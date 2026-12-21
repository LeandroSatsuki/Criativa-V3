// Run with node pilot/check.mjs. Synthetic receipts only, no network.
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {handler} from './reserva.mjs'
import {fresh,routeDay,stores} from '../web/model.mjs'
const hash=data=>createHash('sha256').update(data).digest('hex')
Object.assign(process.env,{RESERVA_INGRESS:'test',RESERVA_SIGN:'test-sign',RESERVA_UNTIL:Date.now()+60000,RESERVA_INVITE_HASH:hash('test')})
const headers={origin:'https://'+'0'.repeat(24)+'--criativa-reserva-7m42.netlify.app','x-reserva':'test'}
const bytes=Buffer.from('ffd801ffd9','hex')
const v={...fresh('Mercado Central'),start:Date.now(),stock:{Alimentos:'2'},returns:{Alimentos:false}}
const receipts=new Map()
const post=(headers,body)=>handler({httpMethod:'POST',headers,isBase64Encoded:true,body:Buffer.from(body).toString('base64')})
globalThis.fetch=async(url,opts)=>{
  assert(url.startsWith('https://criativa-sync-ingress-homolog-akir22dqja-rj.a.run.app/v1/ingress/'))
  const id=url.split('/').at(-1)
  if(!opts.body)return Response.json({ok:true,state:'completed',id,receipt:receipts.get(id)})
  throw Error('Unexpected network write')
}
const finalize=async()=>post(headers,JSON.stringify(v))
assert.equal((await post({...headers,'x-reserva':'wrong'},'{}')).statusCode,403)
const today=await post({...headers,'x-route':'today'},'')
assert.equal(today.statusCode,200)
assert.deepEqual(JSON.parse(today.body),{day:routeDay(),stores})
assert.equal(today.headers['Cache-Control'],'no-store')
assert.equal((await post({...headers,'x-route':'today','x-reserva':'wrong'},'')).statusCode,403)
assert.equal(routeDay(Date.parse('2026-12-22T02:59:59Z')),'2026-12-21')
assert.equal(routeDay(Date.parse('2026-12-22T03:00:00Z')),'2026-12-22')
console.log('PASS daily route auth, no-store, Brasilia midnight')
for(const step of [0,1,3,5]){
  const p={id:crypto.randomUUID(),step,industry:step===0||step===5?null:'Alimentos',hash:hash(bytes)}
  const index=v.photos.length
  v.photos.push(p)
  const key='reserva-photo-'+hash(JSON.stringify([v.id,v.store,v.start,p.id,step,p.industry,p.hash,index]))
  const h={...headers,'x-photo':JSON.stringify({id:v.id,store:v.store,start:v.start,p,index})}
  assert.equal((await post(h,Buffer.from('ffd802ffd9','hex'))).statusCode,400)
  const stage=['FACHADA','ANTES',null,'DEPOIS',null,'CHECKOUT'][step]
  receipts.set(key,[{photoId:key,eventId:key,fileId:'file',pdvFolderId:'folder',stage,
    fileName:'RESERVA-'+v.id+'-'+(index+1)+'-'+stage+'.jpg'}])
  const r=await post(h,bytes)
  assert.equal(r.statusCode,200)
  p.proof=JSON.parse(r.body).proof
}
receipts.set('reserva-final-'+v.id,{rowId:'3',rowAction:'created'})
assert.equal((await finalize()).statusCode,200)
v.photos[1].hash=hash('changed')
assert.equal((await finalize()).statusCode,400)
if(process.env.TEST_COLD){
  const first=receipts.keys().next().value
  const p=v.photos[0]
  p.hash=hash(bytes)
  const h={...headers,'x-photo':JSON.stringify({id:v.id,store:v.store,start:v.start,p,index:0})}
  let reads=0,writes=0
  globalThis.fetch=async(url,opts)=>{
    if(opts.body){
      writes++
      assert.equal(JSON.parse(opts.body).batchId,first)
      return Response.json({ok:true,state:'queued',eventId:first})
    }
    if(!reads++){
      const {setTimeout:sleep}=await import('node:timers/promises')
      await sleep(8332,null,{signal:opts.signal})
      return Response.json({ok:true,id:first,state:'pending'})
    }
    return Response.json({ok:true,id:first,state:'completed',receipt:receipts.get(first)})
  }
  assert.equal((await post(h,bytes)).statusCode,200)
  assert.equal((await post(h,bytes)).statusCode,200)
  assert.equal(writes,1)
  console.log('PASS cold lookup 8332ms; repeated attempt, one enqueue')
}
console.log('PASS invite, integrity, receipts, finalization and tamper rejection')