import { createHmac } from 'node:crypto';
import { normalizeColumnName, normalizePromoterStatus } from './promoter-sheet.ts';
import { parseRoutePromoterIds } from './store-routes.ts';
import { encodeRegistryPassword } from './registry-password.ts';

export class RegistryError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

function requireValue(condition: unknown, message: string, status = 400): asserts condition {
  if (!condition) throw new RegistryError(message, status);
}

type Cell = number | string | boolean;
export type Table = { sheetId: number; rows: Cell[][] };
export type Snapshot = { people: Table; stores: Table; log: Table; revision: string };
export type Principal = { sub: string; user: string; role: string };
export type Change = { sheetId: number; row: number; col: number; value: Cell; field: string };
export type Plan = { changes: Change[]; log: Cell[]; revision: string };
export type Repo = { read(): Promise<Snapshot>; commit(plan: Plan): Promise<void> };

const peopleColumns = {
  id: 'ID_PROMOTOR', name: 'NOME', user: 'USUÁRIO', password: 'SENHA',
  region: 'REGIONAL', role: 'ROLE', phone: 'TELEFONE', status: 'STATUS',
};
const storeColumns = {
  id: 'ID_LOJA', name: 'NOME_LOJA', network: 'GRUPO_REDE', branch: 'FILIAL',
  cnpj: 'CNPJ_LOJA', stateRegistration: 'INSC. ESTADUAL_LOJA', legalName: 'RAZAO_SOCIAL',
  cep: 'CEP_LOJA', address: 'ENDEREÇO_LOJA', number: 'NÚMERO_LOJA', district: 'BAIRRO_LOJA',
  region: 'REGIONAL_LOJA', state: 'UF', responsible: 'ID_PROMOTOR_RESPONSAVEL',
  primary: 'ROTA_PROMOTOR_ID', others: 'ROTA_PROMOTOR_IDS_ADICIONAIS', phone: 'TELEFONE_PROMOTOR',
  day1: 'Segunda', day2: 'Terça', day3: 'Quarta', day4: 'Quinta', day5: 'Sexta', day6: 'Sábado',
};
const storeFields = ['name', 'network', 'branch', 'cnpj', 'stateRegistration', 'legalName',
  'cep', 'address', 'number', 'district', 'region', 'state'] as const;
const days = [1, 2, 3, 4, 5, 6];
const text = (v: unknown) => String(v ?? '').trim();
const canon = (v: unknown) => text(v).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const key = (v: unknown) => canon(v).replace(/[^a-z0-9]/g, '');
const login = (v: unknown) => text(v).toLowerCase();
const inactive = 'INATIVO';
const active = 'ATIVO';
const conflict = 'Esta ficha mudou. Atualize os cadastros e confira os dados antes de salvar.';
const wrongLayout = 'Confira os cabeçalhos e os IDs da planilha antes de editar.';
const sign = (secret: string, value: unknown) =>
  createHmac('sha256', secret).update(JSON.stringify(value)).digest('hex');
function clean(v: unknown) {
  requireValue(typeof v === 'string' && v.length <= 255 && !/[\u0000-\u001f]/.test(v), 'Campo inválido ou muito longo.');
  return v.trim();
}

function bind(table: Table, columns: Record<string, string>) {
  const header = table.rows[0]?.map(normalizeColumnName) ?? [];
  // Na aba PROMOTORES antiga, apenas a coluna A com o título literal "," é o ID.
  if (columns === peopleColumns && table.rows[0]?.[0] === ',' && header[1] === 'NOME'
    && header[2] === 'USUARIO' && header[3] === 'SENHA') header[0] = 'IDPROMOTOR';
  const cols = Object.fromEntries(Object.entries(columns).map(([field, name]) => {
    const label = normalizeColumnName(name);
    const i = header.indexOf(label);
    requireValue(i >= 0 && i === header.lastIndexOf(label), wrongLayout, 409);
    return [field, i];
  }));
  const ids = new Set<string>();
  const rows = table.rows.slice(1).flatMap((cells, index) => {
    if (!cells.some(v => text(v))) return [];
    const read = (field: string) => text(cells[cols[field]]);
    const id = read('id');
    requireValue(/^[1-9]\d{0,12}$/.test(id) && !ids.has(id) && read('name'), wrongLayout, 409);
    ids.add(id);
    return [{ id, cells, read, row: index + 1 }];
  });
  const next = () => String(Math.max(0, ...rows.map(x => Number(x.id))) + 1);
  const patch = (id: string, values: Record<string, Cell>): Change[] => {
    const src = rows.find(x => x.id === id);
    requireValue(src || id === next(), conflict, 409);
    return Object.entries(values).flatMap(([field, value]) => {
      const col = cols[field];
      requireValue(Number.isInteger(col), wrongLayout, 409);
      if (src && src.read(field) === text(value)) return [];
      return [{ sheetId: table.sheetId, row: src?.row ?? table.rows.length, col, value, field }];
    });
  };
  return { rows, next, patch };
}

function records(snapshot: Snapshot, secret: string, principal: Principal) {
  const people = bind(snapshot.people, peopleColumns);
  const shops = bind(snapshot.stores, storeColumns);
  const users = new Set<string>();
  const all = people.rows.map(({ id, read }) => {
    const user = login(read('user'));
    requireValue(user && read('password') && !users.has(user), 'Cadastro com credencial ausente ou repetida. Verifique a base.', 409);
    users.add(user);
    return { id, user, name: read('name'), region: read('region'), phone: read('phone'),
      status: normalizePromoterStatus(read('status')), role: read('role').toUpperCase() };
  });
  requireValue(principal.role === 'SUPERVISOR' && all.some(p => p.role === 'SUPERVISOR' && p.status === active
    && p.id === principal.sub && p.user === login(principal.user)), 'A edição exige um supervisor ativo.', 403);
  const field = all.filter(p => ['', 'FIELD_OPS', 'PROMOTOR'].includes(p.role) && key(p.region) !== 'supervisor');
  const stores = shops.rows.map(({ id, read, cells }) => {
    const responsible = read('responsible');
    const routePromoterIds = parseRoutePromoterIds(read('primary'), read('others'));
    if (!routePromoterIds.length && key(responsible) && key(responsible) !== 'sempromotor') {
      const matched = field.filter(p => key(p.name) === key(responsible));
      if (matched.length === 1) routePromoterIds.push(matched[0].id);
    }
    const info = Object.fromEntries(storeFields.map(f => [f, read(f)])) as Record<typeof storeFields[number], string>;
    const cep = info.cep.replace(/\D/g, '');
    if (cep.length === 7 || cep.length === 8) info.cep = cep.padStart(8, '0');
    return { ...info, id, responsible, routePromoterIds, routePromoterId: routePromoterIds[0] || '',
      routeDays: days.filter(d => read('day' + d).toUpperCase() === 'X'), version: sign(secret, cells) };
  });
  const linked = (id: string) => stores.filter(s => s.routePromoterIds.includes(id));
  const promoters = field.map(({ id, user, name, phone, region, status }) => ({
    id, user, name, phone, region, status,
    version: sign(secret, [people.rows.find(x => x.id === id)!.cells, linked(id).map(s => s.version)]),
  }));
  return { people, shops, stores, promoters, users, linked };
}

type Records = ReturnType<typeof records>;
export function viewRegistry(snapshot: Snapshot, secret: string, principal: Principal, q = new URLSearchParams()) {
  const { stores, promoters, linked } = records(snapshot, secret, principal);
  const regions = [...new Map(stores.filter(s => s.region).map(s => [canon(s.region), s.region])).values()]
    .sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const linkedCounts = Object.fromEntries(promoters.map(p => [p.id, linked(p.id).length]));
  const names = new Map(promoters.map(p => [p.id, p.name]));
  const search = canon(q.get('q')), region = canon(q.get('region')), id = q.get('promoterId');
  const result = stores.filter(s => (!region || canon(s.region) === region)
    && (!q.get('storeId') || q.get('storeId') === s.id)
    && (!id || s.routePromoterIds.includes(id))
    && (!q.get('day') || s.routeDays.includes(Number(q.get('day'))))
    && (!search || canon([s.name, s.network, s.branch, s.address, s.region, s.cnpj, s.cep, s.responsible,
      ...s.routePromoterIds.map(pid => names.get(pid))].join(' ')).includes(search)))
    .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
  const page = Math.min(Math.ceil(result.length / 20) || 1, Math.max(1, parseInt(q.get('page') || '', 10) || 1));
  return { mode: 'edit', promoters, linkedCounts, regions, page, total: result.length, pageSize: 20,
    stores: q.get('scope') === 'stores' && !(id && q.get('allLinked') === '1')
      ? result.slice((page - 1) * 20, page * 20) : result };
}

function routePatch(r: Records, id: string, ids: string[], selected: number[], primary: string) {
  const assigned = ids.map(pid => r.promoters.find(p => p.id === pid && p.status === active));
  const main = assigned.find(p => p?.id === primary);
  requireValue(assigned.every(Boolean) && new Set(ids).size === ids.length
    && (ids.length ? main : !selected.length && !primary), 'Confira o responsável principal e os promotores ativos.');
  requireValue(selected.every(d => days.includes(d)) && new Set(selected).size === selected.length, 'Dias inválidos.');
  return r.shops.patch(id, { primary, others: ids.filter(pid => pid !== primary).join(','),
    responsible: main?.name || '', phone: main?.phone || '',
    ...Object.fromEntries(days.map(d => ['day' + d, selected.includes(d) ? 'X' : ''])) });
}

type Input = Record<string, unknown>;
function keysOnly(data: Input, allowed: string[]) {
  requireValue(Object.keys(data).every(k => allowed.includes(k)), 'A ficha contém um campo não permitido.');
}
function current<T extends { id: string; version: string }>(list: T[], data: Input) {
  const record = list.find(s => s.id === data.id);
  requireValue(record && data.version === record.version, conflict, 409);
  return record;
}

async function personPatch(r: Records, data: Input, create: boolean) {
  keysOnly(data, ['id','version','name','user','region','phone','status','password']);
  const old = create ? undefined : current(r.promoters, data);
  const id = old?.id ?? r.people.next();
  const name = clean(data.name), region = clean(data.region), phone = clean(data.phone ?? '');
  const user = login(clean(data.user)), status = data.status ?? active;
  requireValue(name && region && key(region) !== 'supervisor' && /^[a-z0-9][a-z0-9._@-]{1,99}$/.test(user),
    'Confira nome, regional e usuário.');
  requireValue(user === old?.user || !r.users.has(user), 'O usuário já está cadastrado.', 409);
  requireValue((status === active || status === inactive) && !(create && status !== active), 'Situação inválida.');
  const values: Record<string, Cell> = { name, user, region, phone, status };
  // Logins novos não podem herdar um perfil legado a partir do nome de usuário.
  if (create || user !== old?.user) values.role = 'FIELD_OPS';
  if (create) values.id = Number(id);
  if (create || data.password) {
    const password = clean(data.password);
    requireValue(password.length >= 8, 'Use pelo menos oito caracteres na senha.');
    values.password = await encodeRegistryPassword(password);
  }
  const changes = r.people.patch(id, values);
  if (old) for (const store of r.linked(id)) {
    if (old.status !== status) {
      // Mudar a situação nunca recompõe a escala antiga.
      const remaining = store.routePromoterIds.filter(pid => pid !== id);
      changes.push(...routePatch(r, store.id, remaining, remaining.length ? store.routeDays : [], remaining[0] || ''));
    } else if (store.routePromoterId === id && (old.name !== name || old.phone !== phone)) {
      changes.push(...r.shops.patch(store.id, { responsible: name, phone, primary: id }));
    }
  }
  return { id, changes };
}

function storePatch(r: Records, data: Input, create: boolean) {
  keysOnly(data, ['id','version',...storeFields]);
  const old = create ? undefined : current(r.stores, data);
  const id = old?.id ?? r.shops.next();
  const values: Record<string, Cell> = create ? { id: Number(id) } : {};
  for (const field of storeFields) {
    if (Object.hasOwn(data, field)) values[field] = clean(data[field]);
  }
  requireValue(values.name, 'Informe o nome da loja.');
  if (create || 'cep' in values) {
    requireValue(/^\d{5}-?\d{3}$/.test(text(values.cep)) && values.address && values.number
      && values.region && /^[A-Z]{2}$/.test(text(values.state)), 'Confira o CEP e o endereço.');
    values.cep = text(values.cep).replace('-', '');
  }
  if (old) for (const field of ['address','number','region','district','state'] as const) {
    requireValue(!old[field] || !(field in values) || values[field], 'Confira o endereço.');
  }
  const record = { ...old, ...values };
  requireValue(!r.stores.some(s => s.id !== id && ['name','branch','region','number','address'].every(f =>
    key(s[f as keyof typeof s]) === key(record[f as keyof typeof record]))), 'Já existe uma loja com esse nome, filial e endereço.', 409);
  return { id, changes: r.shops.patch(id, values) };
}

function planRoute(r: Records, data: Input) {
  keysOnly(data, ['id','version','routeDays','routePromoterIds','routePromoterId']);
  const { id } = current(r.stores, data);
  const { routeDays, routePromoterIds, routePromoterId } = data;
  requireValue(Array.isArray(routeDays) && Array.isArray(routePromoterIds) && typeof routePromoterId === 'string', 'Confira o roteiro.');
  return { id, changes: routePatch(r, id, routePromoterIds, routeDays, routePromoterId) };
}

export async function saveRegistry(repo: Repo, principal: Principal, secret: string, command: Input) {
  const { requestId, action, entity, data } = command;
  requireValue(typeof requestId === 'string' && /^[a-z0-9-]{16,80}$/i.test(requestId)
    && (action === 'update' || action === 'create') && data && typeof data === 'object' && !Array.isArray(data),
    'Confira a operação. A exclusão de lojas não está habilitada.');
  const input = data as Input;
  const create = action === 'create';
  requireValue(!create || (!('id' in input) && !('version' in input)), 'ID de cadastro inválido.');
  const snapshot = await repo.read();
  const r = records(snapshot, secret, principal);
  const fingerprint = sign(secret, [principal.sub, action, entity, input]);
  const replay = (snap: Snapshot) => {
    const item = snap.log.rows.slice(1).find(row => row[3] === requestId);
    if (!item) return false;
    requireValue(item[9] === fingerprint, 'Pedido já utilizado. Atualize a ficha.', 409);
    return true;
  };
  if (replay(snapshot)) return viewRegistry(snapshot, secret, principal);
  requireValue(entity === 'promoter' || entity === 'store' || (entity === 'route' && !create), 'Ação não permitida.');
  const { id, changes } = entity === 'promoter' ? await personPatch(r, input, create)
    : entity === 'store' ? storePatch(r, input, create) : planRoute(r, input);
  if (!changes.length) return viewRegistry(snapshot, secret, principal);
  const safeChanges = changes.filter(c => c.field !== 'password');
  const values = (snap: Snapshot) => safeChanges.map(c =>
    (c.sheetId === snap.people.sheetId ? snap.people : snap.stores).rows[c.row]?.[c.col] ?? '');
  const log = [snapshot.revision, new Date().toISOString(), principal.sub, requestId, entity + '.' + action,
    id, JSON.stringify(changes.map(c => [c.sheetId,c.row+1,c.field])), JSON.stringify(values(snapshot)),
    JSON.stringify(safeChanges.map(c => c.value)), fingerprint];
  let failed = false;
  try {
    await repo.commit({ changes, log, revision: snapshot.revision });
  } catch {
    // Um timeout pode acontecer depois da gravação atômica. Nunca repetir às cegas.
    failed = true;
  }
  const saved = await repo.read();
  requireValue(replay(saved) && JSON.stringify(values(saved)) === log[8]
    && changes.every(c => c.field !== 'password' || saved.people.rows[c.row]?.[c.col] === c.value),
    failed ? conflict : 'Não foi possível confirmar a gravação. Atualize os cadastros.', 409);
  return viewRegistry(saved, secret, principal);
}
