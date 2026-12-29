import test from 'node:test';
import assert from 'node:assert/strict';
import { registryHttp } from '../netlify/functions/_shared/registry-http.ts';
import { registryBatch, registryLogHeader } from '../netlify/functions/_shared/registry-sheet.ts';
import { matchesRegistryPassword } from '../netlify/functions/_shared/registry-password.ts';
import { saveRegistry, viewRegistry, type Snapshot, type Repo } from '../netlify/functions/_shared/registry.ts';

const actor = { sub: '1', user: 'supervisao', role: 'SUPERVISOR' };
const secret = 'apenas-testes-locais'.repeat(2);
const requestId = 'operacao-teste-001';
function setup() {
  const snapshot: Snapshot = {
    revision: 'r1',
    people: { sheetId: 1, rows: [
      [',','NOME','USUÁRIO','SENHA','REGIONAL','ROLE','TELEFONE','STATUS'],
      [1,'Supervisão','supervisao','legado','Supervisor','SUPERVISOR','','ATIVO'],
      [2,'Aline Dias','aline','legado','Vitória','FIELD_OPS','200','ATIVO'],
      [3,'Iara Lima','iara','legado','Serra','FIELD_OPS','300','ATIVO'],
      [4,'Luiza Santos','luiza','legado','Serra','FIELD_OPS','400',0],
    ] },
    stores: { sheetId: 2, rows: [
      ['ID_LOJA','NOME_LOJA','GRUPO_REDE','FILIAL','CNPJ_LOJA','INSC. ESTADUAL_LOJA','RAZAO_SOCIAL',
        'CEP_LOJA','ENDEREÇO_LOJA','NÚMERO_LOJA','BAIRRO_LOJA','REGIONAL_LOJA','UF','ID_PROMOTOR_RESPONSAVEL',
        'ROTA_PROMOTOR_ID','ROTA_PROMOTOR_IDS_ADICIONAIS','TELEFONE_PROMOTOR',
        'Segunda','Terça','Quarta','Quinta','Sexta','Sábado','OUTRA'],
      [12,'Loja A','Mercados','2','','','','29000000','Rua A','20','Centro','Vitória','ES','Aline Dias',2,'3','200','X','','X','','','','preservar'],
      [13,'Loja B','Mercados','3','','','','29000000','Rua B','30','Centro','Vitória','ES','Aline Dias',2,'','200','X'],
    ] },
    log: { sheetId: 3, rows: [registryLogHeader] },
  };
  const repo: Repo = {
    read: async () => structuredClone(snapshot),
    async commit({ changes, log, revision }) {
      assert.equal(revision, snapshot.revision);
      for (const c of changes) {
        const table = c.sheetId === 1 ? snapshot.people : snapshot.stores;
        (table.rows[c.row] ??= [])[c.col] = c.value;
      }
      snapshot.log.rows.push(log);
      snapshot.revision += '-novo';
    },
  };
  const save = (entity: string, data: object, id = requestId, action = 'update') =>
    saveRegistry(repo, actor, secret, { requestId: id, entity, action, data });
  return { snapshot, repo, save, read: () => viewRegistry(snapshot, secret, actor) };
}

test('Gestão mantém IDs, dados fora do formulário e vínculos de uma loja editada', async () => {
  const { save, read, snapshot } = setup();
  const matches = viewRegistry(snapshot, secret, actor, new URLSearchParams({ q: 'iara' }));
  assert.deepEqual(matches.stores.map(s => s.id), ['12']);
  const { id, version } = read().stores[0];
  const data = { id, version, name: 'Loja Nova' };
  await save('store', data);
  await save('store', data);
  assert.equal(snapshot.log.rows.length, 2);
  assert.equal(snapshot.stores.rows[1].at(-1), 'preservar');
  assert.deepEqual(read().stores.find(s => s.id === id)?.routePromoterIds, ['2','3']);
  await assert.rejects(save('store', { ...data, name: 'Outra' }), { status: 409 });
  await assert.rejects(save('store', data, 'operacao-teste-002'), { status: 409 });
});

test('Gestão confirma gravação após timeout e bloqueia sobrescrita de roteiro concorrente', async () => {
  const { save, read, snapshot, repo } = setup();
  const { id, version } = read().stores[0];
  const data = { id, version, routeDays: [2,6], routePromoterIds: ['3','2'], routePromoterId: '3' };
  const commit = repo.commit;
  repo.commit = async p => { await commit(p); throw Error('timeout'); };
  const result = await save('route', data);
  assert.equal(result.stores[0].responsible, 'Iara Lima');
  assert.equal(snapshot.stores.rows[1][16], '300');
  assert.deepEqual(result.stores[0].routeDays, [2,6]);
  await assert.rejects(save('route', data, 'operacao-teste-002'), { status: 409 });
  assert.equal(snapshot.log.rows.length, 2);
});

test('Inativar mantém o segundo responsável e remove a escala que ficou sem equipe', async () => {
  const { save, read } = setup();
  const old = read().promoters[0];
  assert.equal(read().promoters[2].status, 'INATIVO');
  await save('promoter', { ...old, status: 'INATIVO' });
  assert.deepEqual(read().stores[0].routePromoterIds, ['3']);
  assert.deepEqual(read().stores[0].routeDays, [1,3]);
  assert.deepEqual(read().stores[1].routeDays, []);
  await save('promoter', { ...read().promoters[0], status: 'ATIVO' }, 'operacao-teste-002');
  assert.equal(read().linkedCounts['2'], 0);
});

test('Gestão rejeita IDs duplicados, alteração de perfil e vínculo com promotor inativo', async () => {
  const { save, read, snapshot } = setup();
  const { id, version } = read().stores[0];
  await assert.rejects(save('route', { id, version, routeDays: [1], routePromoterIds: ['4'], routePromoterId: '4' }), { status: 400 });
  await assert.rejects(save('promoter', { ...read().promoters[0], role: 'SUPERVISOR' }), { status: 400 });
  snapshot.stores.rows[2][0] = 12;
  assert.throws(read, { status: 409 });
  assert.equal(snapshot.log.rows.length, 1);
});

test('Senha nova permite login sem aparecer na resposta ou na auditoria', async () => {
  const { save, snapshot } = setup();
  const password = 'Senha-Simulada-1';
  const result = await save('promoter', { name: 'João', user: 'joao', region: 'Serra', password }, requestId, 'create');
  const encoded = String(snapshot.people.rows.at(-1)![3]);
  assert.match(encoded, /^scrypt-v1:/);
  assert.equal(await matchesRegistryPassword(password, encoded), true);
  assert.equal(await matchesRegistryPassword('incorreta', encoded), false);
  assert.equal(await matchesRegistryPassword('Legado', 'legado'), true);
  assert.doesNotMatch(JSON.stringify([result, snapshot.log]), /scrypt-v1|legado|Senha-Simulada/i);
});

test('Sem permissão e confirmação de base privada nenhuma escrita ocorre', async () => {
  const { repo, snapshot } = setup();
  const access = { actor, repo, secret, allowed: ['1'], isPrivate: async () => false, refresh: async () => {} };
  const url = 'https://example.invalid/api/management';
  const send = (extra: object) => registryHttp(new Request(url, { method:'POST' }), { ...access, ...extra });
  assert.equal((await send({ actor: null })).status, 401);
  assert.equal((await send({ actor: { ...actor, role: 'FIELD_OPS' } })).status, 403);
  assert.equal((await send({ allowed: [], isPrivate: async () => true })).status, 403);
  assert.equal((await send({})).status, 403);
  const result = await (await registryHttp(new Request(url), access)).json();
  assert.equal(result.mode, 'readonly');
  assert.ok(result.promoters.every(p => !('user' in p)));
  assert.equal(snapshot.log.rows.length, 1);
});

test('Sheets envia texto literal e reserva a revisão no mesmo lote da auditoria', () => {
  const batch = registryBatch({ revision:'r1', log:['ok'], changes:[
    { sheetId:2, row:1, col:1, field:'name', value:'=1+2' },
  ] }, 3);
  assert.equal(batch.requests[0].deleteNamedRange?.namedRangeId, 'r1');
  assert.deepEqual(batch.requests[2].updateCells?.rows[0].values[0].userEnteredValue, { stringValue:'=1+2' });
  assert.equal(batch.requests.at(-1)?.appendCells?.sheetId, 3);
});
