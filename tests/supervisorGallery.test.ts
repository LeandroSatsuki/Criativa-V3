import test from 'node:test';
import assert from 'node:assert/strict';
import { completeGalleryPlan, planGallery, readGalleryPage, type Selection, type Visit } from '../src/services/supervisorGallery.ts';
import { galleryAssets } from '../scripts/gallery-portal.mjs';

const base: Selection = { store: { text: '', id: '' }, promoter: '', industry: '', stage: '' };
const visit: Visit = {
  visitId: 'v1', date: '2026-12-29', storeName: 'Praça', region: 'Vitória', storeId: 'A',
  promoterId: 'p1', promoterName: 'Teste', photos: 12, industryNames: ['Sol', 'Lua'],
  industries: [
    { industry: 'Sol', before: 1, after: 5, returns: 0, stock: 0 },
    { industry: 'Lua', before: 0, after: 1, returns: 2, stock: 1 },
  ],
};
const second = { ...visit, visitId: 'v2', storeId: 'B', promoterId: 'p2', photos: 4,
  industryNames: ['Lua'], industries: [visit.industries[1]] };
const rows = [visit, second, visit, { ...visit, visitId: 'v3', photos: 0 }];
const plan = (patch: Partial<Selection>) => planGallery(rows, { ...base, ...patch });
const sol = { ...base, industry: 'SOL' };
const src = 'data:image/jpeg;base64,AA==';
const photo = { stage: 'ANTES' as const, industry: 'Sol', src };
const signal = new AbortController().signal;

test('A galeria não confunde lojas homônimas, promotores nem repete a visita', () => {
  assert.equal(plan({}).total, 16);
  assert.equal(plan({ store: { text: 'praca', id: '' } }).visits.length, 2);
  assert.equal(plan({ store: { text: 'Praça', id: 'A' } }).total, 12);
  assert.equal(plan({ promoter: 'p2', store: { text: 'Praça', id: 'A' } }).total, 0);
  assert.equal(plan({ promoter: 'p2', industry: 'Sol' }).visits.length, 0);
});

test('A etapa usa o resumo mesmo sem indústria. Trocas respeita a execução, inclusive quando o total é zero', () => {
  assert.equal(plan({ stage: 'ANTES' }).total, 1);
  assert.equal(plan({ stage: 'TROCAS' }).total, 4);
  assert.equal(plan({ stage: 'TROCAS', industry: 'SOL' }).visits.length, 0);
  assert.equal(plan({ stage: 'TROCAS', industry: 'Lua', promoter: 'p1' }).total, 2);
  assert.equal(plan({ stage: 'ESTOQUE', industry: 'Sol' }).total, 0);
  assert.equal(plan({ stage: 'DEPOIS', industry: ' sol ' }).total, 5);
});

test('Fotos sem vínculo confirmado não entram em indústria específica e o resumo indica a pendência', () => {
  const missing = { ...visit, industryPending: true, industries: [], industryNames: [] };
  const result = planGallery([missing], sol);
  assert.deepEqual(result, { visits: [], total: 0, pending: 1 });
  assert.equal(planGallery([missing], base).total, 12);
  assert.equal(plan({ industry: 'sol', stage: 'FACHADA' }).visits.length, 1);
  assert.equal(plan({ industry: 'sol', stage: 'CHECKOUT' }).total, null);
});

test('A busca paginada por indústria pede só a etapa visível e mantém a posição na volta', async () => {
  const result = plan(sol);
  assert.equal(result.total, 6);
  const requests = [];
  const read = async (path, options) => {
    const url = new URL(path, 'https://local.test');
    const q = url.searchParams, stage = q.get('stage'), offset = Number(q.get('offset'));
    assert.equal(q.get('industry'), 'SOL');
    assert.equal(q.get('limit'), '4');
    assert.equal(options.signal.aborted, false);
    assert.equal(options.cache, 'no-store');
    requests.push([stage, offset]);
    const total = stage === 'ANTES' ? 1 : 5;
    return { visitId: 'v1', total, photos: Array(Math.min(total-offset, 4)).fill({ ...photo, stage }) };
  };
  for (const [index, start] of [[0,0],[1,1],[5,5],[4,1],[0,0]]) {
    const response = await readGalleryPage(read, result.visits[0], sol, index, signal);
    assert.equal(response.page.total, 6);
    assert.equal(response.offset, start);
  }
  assert.deepEqual(requests, [['ANTES',0],['DEPOIS',0],['DEPOIS',4],['DEPOIS',0],['ANTES',0]]);
});

test('Resposta de outra visita, etapa ou indústria é rejeitada antes da exibição', async () => {
  const expected = plan(sol).visits[0];
  for (const bad of [{ stage: 'DEPOIS' }, { industry: 'Lua' }, { industry: '' }, { src: 'https://invalid' }]) {
    await assert.rejects(readGalleryPage(async () => ({
      visitId: 'v1', total: 1, photos: [{ ...photo, ...bad }],
    }), expected, sol, 0, signal), /não correspondem/);
  }
  await assert.rejects(readGalleryPage(async () => ({
    visitId: 'v2', total: 1, photos: [photo],
  }), expected, sol, 0, signal), /não correspondem/);
  await assert.rejects(readGalleryPage(async () => ({
    visitId: 'v1', total: 2, photos: [photo,photo],
  }), expected, sol, 0, signal), /quantidade/);
});

test('Uma resposta atrasada não reabre a seleção anterior', async () => {
  const controller = new AbortController();
  await assert.rejects(readGalleryPage(async (_, options) => {
    controller.abort();
    assert.equal(options.signal.aborted, true);
    return { visitId: 'v1', total: 1, photos: [photo] };
  }, plan(sol).visits[0], sol, 0, controller.signal), { name: 'AbortError' });
});

test('A consulta tem limite mesmo se a resposta ficar presa na leitura das fotos', async () => {
  let aborted = false;
  await assert.rejects(readGalleryPage((_, options) => {
    options.signal.addEventListener('abort', () => { aborted = true; });
    return new Promise(() => {});
  }, plan(sol).visits[0], sol, 0, signal, Date.now()+60), /demorou/);
  assert.equal(aborted, true);
});

test('O adaptador interrompe a integração quando o painel publicado mudou', async () => {
  await assert.rejects(galleryAssets('', () => 'outra versão'), /versão do portal mudou/);
});

const report = (pending: number) => ({
  from: visit.date, to: visit.date, pendingIndustryVisits: pending, pendingSummaries: 0,
  visits: rows.slice(0,2).map((row, i) => i < pending
    ? { ...row, industries: [], industryNames: [], industryPending: true } : row),
});

test('Conclui o índice por período sem buscar evidências durante a classificação', async () => {
  const updated = [];
  let pending = 2;
  const result = await completeGalleryPlan(async path => {
    assert.equal(path, '/supervisor/reports?from=2026-12-29&to=2026-12-29');
    return report(--pending);
  }, report(2), sol, signal, data => updated.push(data.pendingIndustryVisits));
  assert.deepEqual(updated, [1,0]);
  assert.equal(result.total, 6);
  assert.equal(result.incomplete, false);
});

test('Interrompe a busca sem progresso e rejeita um período diferente', async () => {
  let calls = 0;
  const result = await completeGalleryPlan(async () => {
    calls++;
    return report(1);
  }, report(1), sol, signal, () => {});
  assert.equal(calls, 1);
  assert.equal(result.incomplete, true);
  await assert.rejects(completeGalleryPlan(async () => ({ ...report(0), to: '2026-12-30' }),
    report(1), sol, signal, () => assert.fail()), /período mudou/);
});
