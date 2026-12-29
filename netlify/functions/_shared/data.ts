import { getEnv } from './env';
import { getJsonStore } from './storage';
import { getBrasiliaDate } from './time';
import type { Role, User } from '../../../src/types';
import { createHash } from 'node:crypto';
import { isConfigCacheFresh } from './config-cache';
import { matchesRegistryPassword } from './registry-password.ts';
import { privateRegistryId, readPrivateConfig } from './registry-access.ts';
import {
  findColumnIndex,
  getRowValue,
  getTableDataRows,
  mapPromotersTable,
  normalizeColumnName,
  normalizeRole,
  PROMOTER_SHEET_NAMES,
  type SheetTable,
} from './promoter-sheet';
import { parseRoutePromoterIds } from './store-routes';
import { hasMinimumStoreCoverage } from './config-integrity';
export { getStoresForUser } from './store-routes';

export type AppData = {
  schemaVersion?: number;
  cachedAt?: string;
  industries: string[];
  promoters: Array<{
    id: string;
    name: string;
    user: string;
    pass: string;
    region: string;
    phone?: string;
    role?: Role;
    status?: 'ATIVO' | 'INATIVO';
  }>;
  stores: Array<{
    id: string;
    name: string;
    region: string;
    responsible: string;
    routePromoterId?: string;
    routePromoterIds?: string[];
    routeDays?: number[];
  }>;
  timestamp: string | null;
};

type ProvisionalUser = {
  id?: string;
  name?: string;
  user?: string;
  passHash?: string;
  region?: string;
  storeResponsible?: string;
  phone?: string;
  role?: Role;
  expiresAt?: string;
};

const CONFIG_SCHEMA_VERSION = 9;
const defaultIndustries = ['Veneza', 'Idealpan', 'Maricota', 'VidaVeg'];
const configStore = getJsonStore('criativa-config');
// Uma base privada nunca lê ou substitui a última escala da operação legada.
const configKey = () => {
  const id = privateRegistryId();
  return id ? 'registry-' + createHash('sha256').update(id).digest('hex') : 'latest';
};

const parseSupervisorUsers = () => {
  const raw = getEnv('BACKEND_SUPERVISOR_USERS') || '';
  return new Set(
    raw
      .split(',')
      .map((value) => value.toLowerCase().trim())
      .filter(Boolean),
  );
};

const normalizeCredential = (value: string) => value.toLowerCase().trim();

const hashCredential = (value: string) =>
  createHash('sha256').update(normalizeCredential(value)).digest('hex');

const normalizeProvisionalUsers = (users: ProvisionalUser[], defaultRole: Role) =>
  users
    .map((user) => ({
      id: String(user.id || user.user || '').toLowerCase().trim(),
      name: String(user.name || '').trim(),
      user: String(user.user || '').toLowerCase().trim(),
      passHash: String(user.passHash || '').toLowerCase().trim(),
      region: String(user.region || (defaultRole === 'SUPERVISOR' ? 'SUPERVISOR' : '')).trim(),
      storeResponsible: String(user.storeResponsible || '').trim(),
      phone: String(user.phone || '').trim(),
      role: normalizeRole(user.role) || defaultRole,
      expiresAt: user.expiresAt ? String(user.expiresAt).trim() : '',
    }))
    .filter((user) => {
      if (!user.id || !user.name || !user.user || !user.passHash || !user.region) return false;
      if (!/^[a-f0-9]{64}$/.test(user.passHash)) return false;
      if (!user.expiresAt) return true;

      const expiration = new Date(user.expiresAt).getTime();
      return Number.isFinite(expiration) && expiration > Date.now();
    });

const parseDelimitedProvisionalUsers = (raw: string): ProvisionalUser[] =>
  raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [id, name, user, passHash, region, roleOrExpiresAt, expiresAt, storeResponsible, phone] = line
        .split('|')
        .map((value) => value?.trim() || '');
      const role = normalizeRole(roleOrExpiresAt);
      return {
        id,
        name,
        user,
        passHash,
        region,
        role,
        expiresAt: role ? expiresAt : roleOrExpiresAt,
        storeResponsible,
        phone,
      };
    });

const parseProvisionalUsersFromEnv = (envName: string, defaultRole: Role) => {
  const raw = getEnv(envName) || '';
  if (!raw.trim()) return [];

  try {
    const parsed = JSON.parse(raw) as ProvisionalUser[] | ProvisionalUser;
    const users = Array.isArray(parsed) ? parsed : [parsed];
    return normalizeProvisionalUsers(users, defaultRole);
  } catch {
    return normalizeProvisionalUsers(parseDelimitedProvisionalUsers(raw), defaultRole);
  }
};

const parseProvisionalUsers = () => [
  ...parseProvisionalUsersFromEnv('BACKEND_PROVISIONAL_SUPERVISORS', 'SUPERVISOR'),
  ...parseProvisionalUsersFromEnv('BACKEND_PROVISIONAL_USERS', 'FIELD_OPS'),
];

export const getProvisionalSupervisorDiagnostics = () => {
  const raw = getEnv('BACKEND_PROVISIONAL_SUPERVISORS') || '';
  const rawUsers = getEnv('BACKEND_PROVISIONAL_USERS') || '';
  const provisionalSupervisors = parseProvisionalUsersFromEnv('BACKEND_PROVISIONAL_SUPERVISORS', 'SUPERVISOR');
  const provisionalUsers = parseProvisionalUsersFromEnv('BACKEND_PROVISIONAL_USERS', 'FIELD_OPS');
  return {
    configured: Boolean(raw.trim()),
    validCount: provisionalSupervisors.length,
    provisionalUsers: {
      configured: Boolean(rawUsers.trim()),
      validCount: provisionalUsers.length,
    },
  };
};

const resolvePromoterRole = (promoter: { id: string; user: string; region: string; role?: Role }): Role => {
  const envSupervisors = parseSupervisorUsers();
  if (promoter.role) return promoter.role;
  if (promoter.region.toUpperCase().trim() === 'SUPERVISOR') return 'SUPERVISOR';
  if (envSupervisors.has(promoter.user) || envSupervisors.has(promoter.id)) return 'SUPERVISOR';
  return 'FIELD_OPS';
};

const isCompleteConfig = (data: AppData | null | undefined) =>
  Boolean(
    data?.schemaVersion === CONFIG_SCHEMA_VERSION &&
    data.industries?.length &&
    data.promoters?.length &&
    data.stores?.length &&
    hasMinimumStoreCoverage(data.stores.length, getEnv('BACKEND_MIN_STORE_COUNT')),
  );

const isReusableConfig = (data: AppData | null | undefined) =>
  isCompleteConfig(data) && isConfigCacheFresh(data?.cachedAt);

const hasOperationalData = (data: AppData | null | undefined) =>
  Boolean(
    data?.industries?.length &&
    data.promoters?.length &&
    data.stores?.length &&
    hasMinimumStoreCoverage(data.stores.length, getEnv('BACKEND_MIN_STORE_COUNT')),
  );

const parseSheet = (text: string) => {
  const jsonStart = text.indexOf('{');
  const jsonEnd = text.lastIndexOf('}');
  if (jsonStart === -1 || jsonEnd === -1) {
    throw new Error('Resposta da planilha inválida');
  }
  return JSON.parse(text.slice(jsonStart, jsonEnd + 1)) as { table?: SheetTable };
};

const fetchSheetData = async (sheetName: string) => {
  const spreadsheetId = getEnv('BACKEND_GOOGLE_SHEETS_ID');
  if (!spreadsheetId) return null;

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 30000);

  try {
    const url = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/gviz/tq?tqx=out:json&sheet=${encodeURIComponent(sheetName)}`;
    const response = await fetch(url, {
      signal: controller.signal,
      cache: 'no-store',
      headers: { 'Cache-Control': 'no-cache' },
    });
    const text = await response.text();
    const json = parseSheet(text);
    return json.table || null;
  } finally {
    clearTimeout(timeoutId);
  }
};

const fetchFirstAvailableSheetData = async (sheetNames: readonly string[]) => {
  for (const sheetName of sheetNames) {
    try {
      const table = await fetchSheetData(sheetName);
      if (table?.rows?.length && table.rows.length > 1) return table;
    } catch {
      // Continue with the legacy tab name before falling back to cached data.
    }
  }
  return null;
};

const mapConfig = async (): Promise<AppData> => {
  const privateId = privateRegistryId();
  const [industriesTable, promotersTable, storesTable] = privateId
    ? await readPrivateConfig(privateId)
    : [
      await fetchSheetData('INDUSTRIAS'),
      await fetchFirstAvailableSheetData(PROMOTER_SHEET_NAMES),
      await fetchSheetData('CADASTRO_LOJAS'),
    ];

  const industries = industriesTable?.rows
    .map((row) => row.c?.[0]?.v)
    .filter((value): value is string => Boolean(value) && value !== 'INDUSTRIAS') ?? [];

  const promoters = mapPromotersTable(promotersTable);

  const storeIdColumn = findColumnIndex(storesTable, ['ID_LOJA', 'CODIGO_LOJA', 'ID'], 0);
  const storeNameColumn = findColumnIndex(storesTable, [
    'NOME_LOJA',
    'NOME_DA_LOJA',
    'NOME_DO_PDV',
    'NOME_PDV',
    'PDV',
    'LOJA',
  ], 2);
  const storeRegionColumn = findColumnIndex(storesTable, [
    'REGIAO',
    'REGIONAL',
    'REGIONAL_LOJA',
    'UF',
    'CIDADE',
  ], 9);
  const storeResponsibleColumn = findColumnIndex(storesTable, [
    'PROMOTOR',
    'RESPONSAVEL',
    'RESPONSAVEL_LOJA',
    'ID_PROMOTOR_RESPONSAVEL',
  ], 11);
  const routePromoterIdColumn = findColumnIndex(storesTable, [
    'ROTA_PROMOTOR_ID',
    'ID_PROMOTOR_ROTA',
  ], -1);
  const additionalRoutePromoterIdsColumn = findColumnIndex(storesTable, [
    'ROTA_PROMOTOR_IDS_ADICIONAIS',
    'IDS_PROMOTORES_ADICIONAIS',
    'ROTA_PROMOTORES_ADICIONAIS',
  ], -1);
  const routeDayColumns = [
    findColumnIndex(storesTable, ['SEGUNDA', 'SEG', 'SEGUNDA_FEIRA'], -1),
    findColumnIndex(storesTable, ['TERCA', 'TER', 'TERCA_FEIRA'], -1),
    findColumnIndex(storesTable, ['QUARTA', 'QUA', 'QUARTA_FEIRA'], -1),
    findColumnIndex(storesTable, ['QUINTA', 'QUI', 'QUINTA_FEIRA'], -1),
    findColumnIndex(storesTable, ['SEXTA', 'SEX', 'SEXTA_FEIRA'], -1),
    findColumnIndex(storesTable, ['SABADO', 'SAB', 'SABADO_FEIRA'], -1),
  ];

  const stores = storesTable
    ? getTableDataRows(storesTable)
      .map((row) => {
        const routePromoterId = getRowValue(row, routePromoterIdColumn);
        const additionalIds = parseRoutePromoterIds(getRowValue(row, additionalRoutePromoterIdsColumn));
        return {
          id: getRowValue(row, storeIdColumn),
          name: getRowValue(row, storeNameColumn),
          region: getRowValue(row, storeRegionColumn),
          responsible: getRowValue(row, storeResponsibleColumn),
          routePromoterId,
          routePromoterIds: parseRoutePromoterIds(routePromoterId, ...additionalIds),
          routeDays: routeDayColumns.flatMap((columnIndex, index) =>
            normalizeColumnName(getRowValue(row, columnIndex)) === 'X' ? [index + 1] : []),
        };
      })
      .filter((store) => store.name && normalizeColumnName(store.name) !== 'NOMELOJA')
    : [];

  return {
    schemaVersion: CONFIG_SCHEMA_VERSION,
    cachedAt: new Date().toISOString(),
    industries: industries.length > 0 ? industries : defaultIndustries,
    promoters,
    stores,
    timestamp: getBrasiliaDate().toISOString(),
  };
};

export const getAppData = async () => {
  const key = configKey();
  const cached = await configStore.get<AppData>(key);
  if (isReusableConfig(cached)) return cached;

  try {
    const fresh = await mapConfig();
    if (hasOperationalData(fresh)) {
      await configStore.set(key, fresh);
      return fresh;
    }

    if (hasOperationalData(cached)) return cached;

    await configStore.set(key, fresh);
    return fresh;
  } catch (error) {
    if (hasOperationalData(cached)) return cached;
    throw error;
  }
};

export const refreshAppData = async () => {
  const fresh = await mapConfig();
  if (hasOperationalData(fresh)) {
    await configStore.set(configKey(), fresh);
  }
  return fresh;
};

export const findUserByCredentials = async (userName: string, password: string) => {
  // Depois de uma troca de senha ou inativação, uma credencial anterior
  // nunca deve voltar a ser aceita por causa de um cache desatualizado.
  const data = privateRegistryId() ? await mapConfig() : await getAppData();
  const u = normalizeCredential(userName);
  const p = normalizeCredential(password);

  let found: AppData['promoters'][number] | undefined;
  for (const promoter of data.promoters) {
    if (promoter.user === u && await matchesRegistryPassword(p, promoter.pass)) {
      found = promoter;
      break;
    }
  }
  if (!found) {
    const provisional = parseProvisionalUsers().find(
      (user) => user.user === u && user.passHash === hashCredential(p),
    );

    if (!provisional) return null;

    return {
      id: provisional.id,
      name: provisional.name,
      role: provisional.role,
      region: provisional.region,
      storeResponsible: provisional.storeResponsible,
      user: provisional.user,
    } as User;
  }

  if (found.status === 'INATIVO') {
    throw new InactiveUserError();
  }

  const role = resolvePromoterRole(found);
  return {
    id: found.id,
    name: found.name,
    role,
    region: found.region,
    user: found.user,
  } as User;
};

export class InactiveUserError extends Error {
  constructor() {
    super('Cadastro inativo. Procure seu supervisor.');
    this.name = 'InactiveUserError';
  }
}

export const isRegisteredUserInactive = async (id: string, user: string) => {
  const data = await getAppData();
  const normalizedId = String(id || '').trim();
  const normalizedUser = normalizeCredential(user || '');
  const promoter = data.promoters.find((item) => (
    item.id === normalizedId || item.user === normalizedUser
  ));
  return promoter?.status === 'INATIVO';
};
