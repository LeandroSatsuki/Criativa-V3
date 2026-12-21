import assert from 'node:assert/strict'
import {binding,digest,receiver,eligible,assigned} from './roster.mjs'
const p={A:'12',B:'Teste Um',C:'teste.um',E:'Sul',F:'',H:'ATIVO'}
const invite='r.'+'a'.repeat(64)
const monday=new Date('2026-12-21T14:30:00Z')
const stores=[
  {A:'1',C:'Loja A',M:'X',V:'12'},
  {A:'2',C:'Loja B',M:'X',V:'2',W:'12;13'},
  {A:'3',C:'Loja C',M:'X',L:'TESTE UM'},
  {A:'4',C:'Loja D',M:'X',L:'TESTE UM',V:'2'},
  {A:'5',C:'Loja E',N:'X',V:'12'}
]
assert.deepEqual(assigned(p,stores,monday).stores.map(s=>s.id),['1','2','3'])
assert.deepEqual(assigned(p,stores,new Date('2026-12-20T18:00:00Z')).stores,[])
for(const change of [{A:'0'},{F:'SUPERVISOR'},{E:'Supervisor'},{H:'INATIVO'},{C:''}]){
  assert(!eligible({...p,...change}))
}
assert.notEqual(binding({...p,C:'renamed'}),binding(p))
assert.throws(()=>assigned(p,[...stores,stores[0]],monday))
const origin='https://test.invalid'
const event={httpMethod:'POST',headers:{origin,'x-reserva':invite,'x-route':'today'}}
const config={origin,allow:{[digest(invite)]:binding(p)},until:Date.now()+60000}
const handler=receiver(config)
let requests=0
globalThis.fetch=async(url,options)=>{
  requests++
  assert.equal(options.method,'GET')
  assert(!options.body)
  const query=url.searchParams.get('tq')
  assert.equal(query,'select A,B,C,E,F,H')
  return Response.json({status:'error'})
}
process.env.RESERVA_ROUTE_SOURCE='A'.repeat(40)
for(const change of [{body:'{}'},{httpMethod:'GET'},{rawQuery:'userId=2'},
  {headers:{...event.headers,origin:'https://another.invalid'}},{headers:{...event.headers,'x-reserva':'r.'+'b'.repeat(64)}}]){
  assert.equal((await handler({...event,...change})).statusCode,403)
}
assert.equal((await receiver({...config,until:0})(event)).statusCode,403)
assert.equal(requests,0)
assert.equal((await handler(event)).statusCode,503)
assert.equal(requests,1)
console.log('PASS shared routes, fallback, weekday, blocked roles, binding, grant expiry and closed error path')
