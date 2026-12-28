import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { getStore } from '@netlify/blobs-conditional';
import { claimVisit, type VisitClaimStore } from '../netlify/functions/_shared/visit-claim.ts';
import { sweepUploads, QUIET_MS, type StoredChunk } from '../netlify/functions/_shared/upload-recovery.ts';
import { buildVisitSummary, type VisitSummary } from '../netlify/functions/_shared/visit-summary.ts';
import type { VisitRecord } from '../netlify/functions/_shared/visits.ts';

const owner = { id: 'test123', role: 'FIELD_OPS', name: 'Teste', user: 'qa' };
const start = Date.parse('2026-12-27T14:00:00Z');

test('adaptador envia as condições de criação e de versão até o armazenamento', async () => {
  const conditions: string[] = [];
  const store = getStore({
    name: 'synthetic', siteID: 'synthetic', token: 'mock', edgeURL: 'https://storage.invalid',
    fetch: async (_url, init) => {
      const headers = new Headers(init?.headers);
      conditions.push(headers.get('if-none-match') || headers.get('if-match') || '');
      return new Response(null, {status:412});
    },
  });
  assert.equal((await store.setJSON('sample',{}, {onlyIfNew:true})).modified,false);
  assert.equal((await store.setJSON('sample',{}, {onlyIfMatch:'"old"'})).modified,false);
  assert.deepEqual(conditions,['*','"old"']);
});
const data = {
  visitId: 'VISIT-00000AAA', user: owner, draftOwnerId: owner.id,
  currentStoreId: 'a', currentStore: 'Simulação', checkInTime: '2026-12-27T12:00:00Z',
  checkOutTime: '2026-12-27T13:00:00Z',
  photos: { FACHADA: ['/9gAAQIDBP/Z'], CHECKOUT: ['/9gABQIDBP/Z'] },
};

function fixture(payload: any = data) {
  const text = JSON.stringify(payload);
  const hash = createHash('sha256').update(text).digest('hex').slice(0,32);
  const parts: StoredChunk[] = [text.slice(0,56), text.slice(56)].map((value,index) => ({
    value, createdAt: new Date(start).toISOString(), total: 2, index, visitId: payload.visitId,
    ...(index ? { owner } : {}),
  }));
  const entries = parts.map((_,i) => ({ key: 'uploads/' + owner.id + '/' + hash + '/00' + i, etag: 'part' + i }));
  const state = { record: null as VisitRecord | null, writes: 0, reads: 0, indexes: 0, summaries: [] as VisitSummary[] };
  const visits: VisitClaimStore = {
    read: async () => state.record && { record: state.record, etag: String(state.writes) },
    write: async (record,etag) => {
      if (state.record ? etag !== String(state.writes) : !!etag) return false;
      state.record = record; state.writes++; return true;
    },
    index: async (record) => { state.indexes++; state.summaries = [buildVisitSummary(record),buildVisitSummary(record)]; },
  };
  const deps = {
    visits, summaries: async () => state.summaries, legacyOwner: async () => owner,
    read: async ({key}: {key:string}) => { state.reads++; return parts[Number(key.slice(-3))]; },
  };
  const run = (ledger = {}, now = start + QUIET_MS) => sweepUploads(entries,ledger,deps,now);
  const execute = async () => run((await run({},start)).ledger);
  return { hash, entries, parts, state, visits, run, execute };
}

test('aguarda estabilidade, recupera na fila normal apenas uma vez e evita reler fotos', async () => {
  const f = fixture();
  const a = await f.run({}, start);
  assert.equal((await f.run(a.ledger,start+QUIET_MS-1)).outcome,'idle');
  assert.equal(f.state.reads,0);
  const b = await f.run(a.ledger);
  assert.equal(b.outcome,'recovered');
  assert.equal(f.state.record?.syncStatus,'pendente');
  assert.deepEqual(f.state.record?.payload.photos,data.photos);
  assert.equal(f.state.record?.payload.checkOutTime,data.checkOutTime);
  assert.equal(f.state.summaries[1].photoCount,2);
  assert.equal((await f.run(b.ledger,start+QUIET_MS*3)).outcome,'idle');
  assert.equal(f.state.reads,2);
  assert.equal(f.state.writes,1);
  assert.deepEqual((await sweepUploads([],b.ledger,{} as any)).ledger,{});
});

test('celular e dois agendamentos simultâneos só admitem uma gravação', async () => {
  const f = fixture();
  const results = await Promise.all([f.execute(),f.execute(),...Array.from({length:6},()=>claimVisit(f.visits,data,f.hash))]);
  assert.equal(f.state.writes,1);
  assert.equal(f.state.indexes,1);
  assert.equal(results.filter(x=>'kind' in x && x.kind==='created').length,1);
});

test('mantém comprovantes de visita já entregue, inclusive com reenvio ou análise tardia', async () => {
  const f = fixture();
  await f.execute();
  const original = f.state.record!;
  original.syncStatus='enviado';
  original.payload.driveSync={ finalizedAt:'ok', photos:{ test:'ok' } };
  const before=structuredClone(original);
  assert.equal((await f.execute()).outcome,'existing');
  assert.equal((await claimVisit(f.visits,data,f.hash)).kind,'existing');
  assert.equal((await claimVisit(f.visits,{...data,user:{id:'other'}},f.hash)).kind,'conflict');
  assert.equal((await claimVisit(f.visits,data,'different')).kind,'conflict');
  await claimVisit(f.visits,{visitId:data.visitId,user:owner,aiResults:{}},undefined,true);
  assert.deepEqual(f.state.record,before);
  assert.equal(f.state.writes,1);
});

test('não restaura sobre um resumo já finalizado sem registro principal',async()=>{
  const f=fixture();
  f.state.summaries=[{syncStatus:'enviado',photoCount:2,payload:{user:owner}} as VisitSummary];
  assert.equal((await f.execute()).outcome,'conflict');
  assert.equal(f.state.writes,0);
});

test('promove somente rascunho vazio da IA mediante versão, preservando resultados',async()=>{
  const f=fixture();
  await claimVisit(f.visits,{visitId:data.visitId,user:owner,aiResults:{a:1}},undefined,true);
  assert.equal((await f.execute()).outcome,'recovered');
  assert.deepEqual(f.state.record?.payload.aiResults,{a:1});
  assert.equal(f.state.writes,2);
});

test('fragmento que chega depois reinicia a janela de espera',async()=>{
  const f=fixture();
  const tail=f.entries.pop()!;
  const first=await f.execute();
  assert.equal(first.outcome,'incomplete');
  f.entries.push(tail);
  const b=await f.run(first.ledger);
  assert.equal(b.outcome,'idle');
  assert.equal((await f.run(b.ledger,start+2*QUIET_MS)).outcome,'recovered');
});

test('upload antigo válido usa o cadastro do servidor, sem confiar no nome enviado',async()=>{
  const f=fixture({...data,user:{...owner,name:'nome antigo'}});
  f.parts.forEach((c,i)=>{f.parts[i]={value:c.value,createdAt:c.createdAt};});
  assert.equal((await f.execute()).outcome,'recovered');
  assert.deepEqual(f.state.record?.payload.user,owner);
});

test('fragmentos faltantes, adulterados, trocados ou inconsistentes são preservados',async()=>{
  for(const change of [
    (f:ReturnType<typeof fixture>)=>{f.entries.shift();},
    (f:ReturnType<typeof fixture>)=>{f.parts[0].value+=' ';},
    (f:ReturnType<typeof fixture>)=>{f.parts[0].index=1;},
    (f:ReturnType<typeof fixture>)=>{f.parts[1].total=3;},
    (f:ReturnType<typeof fixture>)=>{f.parts[1].visitId='VISIT-BBBBBBBB';},
    (f:ReturnType<typeof fixture>)=>{f.parts[1].owner={...owner,id:'different'};},
    (f:ReturnType<typeof fixture>)=>{f.parts[1].createdAt=new Date(start+1000).toISOString();},
  ]){
    const f=fixture();change(f);
    const copy=structuredClone(f.parts);
    await f.execute();
    assert.equal(f.state.writes,0);
    assert.deepEqual(f.parts,copy);
  }
});

test('não restaura descarte autorizado, dono divergente, foto local, visita aberta nem manifesto externo',async()=>{
  for(const patch of [{visitId:'VISIT-9ADC2CA2'},{draftOwnerId:'other'},{checkOutTime:null},
    {photos:{...data.photos,CHECKOUT:['criativa-photo-v1:123']}},{driveSync:{photos:{}}}]){
    const f=fixture({...data,...patch});
    assert.equal((await f.execute()).outcome,'invalid');
    assert.equal(f.state.writes,0);
  }
});

test('se a indexação falhar depois de gravar, retoma sem sobrescrever o registro',async()=>{
  const f=fixture();
  const index=f.visits.index;
  f.visits.index=async()=>{throw Error('temporário');};
  const first=await f.execute();
  assert.equal(first.outcome,'retry');
  f.visits.index=index;
  const next=await f.run(first.ledger,start+QUIET_MS*2);
  assert.equal(next.outcome,'reindexed');
  assert.equal(f.state.indexes,1);
  assert.equal(f.state.writes,1);
});

test('confere encerramento automático às 21h sem exigir foto de saída',async()=>{
  const scheduledAt='2026-12-27T00:00:00Z';
  const payload={...data,checkInTime:'2026-12-26T21:00:00Z',checkOutTime:scheduledAt,
    automaticCheckout:{reason:'end_of_day',scheduledAt,recordedAt:'2026-12-27T00:05:00Z'},
    photos:{FACHADA:data.photos.FACHADA}};
  const f=fixture(payload);
  assert.equal((await f.execute()).outcome,'recovered');
  assert.deepEqual(f.state.record?.payload.automaticCheckout,payload.automaticCheckout);
  assert.equal((await fixture({...payload,automaticCheckout:null}).execute()).outcome,'invalid');
});

test('falha temporária não bloqueia a recuperação seguinte nem provoca repetição imediata', async()=>{
  const f=fixture();
  const read=f.visits.read;
  f.visits.read=async()=>{throw Error('rede');};
  const failed=await f.execute();
  assert.equal(failed.outcome,'retry');
  f.visits.read=read;
  assert.equal((await f.run(failed.ledger,start+QUIET_MS+1000)).outcome,'idle');
  assert.equal((await f.run(failed.ledger,start+2*QUIET_MS)).outcome,'recovered');
  assert.equal(f.state.writes,1);
});
