import {createHash,createHmac,timingSafeEqual} from 'node:crypto'
import {setTimeout as delay} from 'node:timers/promises'
import {validId,validHash,ready,routeDay,stores,industries,MAX} from '../web/model.mjs'

// No client-supplied destination, queue, URL, folder ID, spreadsheet ID or row.
const base='https://criativa-sync-ingress-homolog-akir22dqja-rj.a.run.app/v1/ingress/'
const stages=['FACHADA','ANTES','ESTOQUE','DEPOIS','TROCAS','CHECKOUT']
const hash=b=>createHash('sha256').update(b).digest('hex')
const check=ok=>{if(!ok)throw new RangeError('Invalid request')}
const reply=(statusCode,data={})=>({statusCode,headers:{'Content-Type':'application/json','Cache-Control':'no-store'},body:JSON.stringify(data)})
function meta({id,store,start},p,index){
  check(validId(id)&&stores.includes(store)&&Number.isSafeInteger(start)&&start>1700000000000&&start<Date.now()+86400000)
  check(validId(p?.id)&&validHash(p.hash)&&Number.isInteger(index)&&index>=0&&index<242)
  check(Number.isInteger(p.step)&&stages[p.step]&&([0,5].includes(p.step)?p.industry===null:industries.includes(p.industry)))
  const signature=JSON.stringify([id,store,start,p.id,p.step,p.industry,p.hash,index])
  const key='reserva-photo-'+hash(signature)
  const visitId='RESERVA-'+id,industry=p.industry||'Visita'
  return {eventId:key,idempotencyKey:key,visitId,photoId:key,industry,order:index+1,
    stage:stages[p.step],mimeType:'image/jpeg',fileName:visitId+'-'+(index+1)+'-'+stages[p.step]+'.jpg',
    industryFolderName:'RESERVA - '+industry,
    visitFolderName:new Date(start).toLocaleDateString('pt-BR',{timeZone:'America/Sao_Paulo'}).replaceAll('/','-'),
    pdvFolderName:store,subfolderName:p.step===4?'DEVOLUCOES':''}
}
async function request(path,body,signal){
  const r=await fetch(base+path,{method:body?'POST':'GET',redirect:'error',signal,
    headers:{'content-type':'application/json','x-ingress-token':process.env.RESERVA_INGRESS},
    body:body?JSON.stringify(body):undefined})
  if(!r.ok)throw Error('Google refused request')
  const value=await r.json()
  if(!value.ok)throw Error('Invalid response')
  return value
}
async function run(key,route,body){
  // Share a single budget across lookup, enqueue and polling. On a cold
  // start the lookup alone can exceed 8 s. Never turn a failed read into a write.
  const signal=AbortSignal.timeout(22000)
  const started=Date.now()
  const lookup=async()=>{
    const job=await request('jobs/'+key,undefined,signal)
    if(job.id!==key)throw Error('Invalid job')
    return job
  }
  let job=await lookup()
  if(job.state==='pending'&&body){
    const submitted=await request(route,body,signal)
    if(submitted.eventId!==key)throw Error('Invalid event')
    if(submitted.state==='completed')job=await lookup()
  }
  if(job.state!=='completed'&&job.state!=='dead_letter'&&Date.now()-started<17000){
    await delay(1700)
    job=await lookup()
  }
  if(job.state==='dead_letter')return {response:reply(409)}
  if(job.state!=='completed')return {response:reply(202)}
  return {receipt:job.receipt}
}

export async function handler(event){
  const h=event.headers||{}, cfg=process.env
  if(event.httpMethod!=='POST'||!/^https:\/\/[a-f0-9]{24}--criativa-reserva-7m42[.]netlify[.]app$/.test(h.origin) ||
    !cfg.RESERVA_INGRESS||!cfg.RESERVA_SIGN||!validHash(cfg.RESERVA_INVITE_HASH)||
    !(Date.now()<Number(cfg.RESERVA_UNTIL))||
    !timingSafeEqual(Buffer.from(hash(h['x-reserva']||'')),Buffer.from(cfg.RESERVA_INVITE_HASH)))return reply(403)
  const sign=key=>createHmac('sha256',cfg.RESERVA_SIGN).update(key).digest('hex')
  try{
    check((event.body||'').length<200000)
    const bytes=Buffer.from(event.body||'',event.isBase64Encoded?'base64':'utf8')
    if(h['x-route']==='today'){
      check(!h['x-photo']&&!bytes.length)
      // This pilot has one test identity. Only return its assigned test stores.
      return reply(200,{day:routeDay(),stores})
    }
    if(h['x-photo']){
      const data=JSON.parse(h['x-photo'])
      const {id,p,index}=data,photo=meta(data,p,index)
      if(bytes.length)check(bytes.length<=MAX&&bytes[0]===255&&bytes[1]===216&&bytes.at(-2)===255&&bytes.at(-1)===217&&hash(bytes)===p.hash)
      const key=photo.eventId
      const {receipt,response}=await run(key,'photo-batch',bytes.length?{
        eventType:'PHOTO_UPLOAD_BATCH',batchId:key,eventId:key,photos:[{...photo,base64:bytes.toString('base64')}]
      }:null)
      if(response)return response
      const item=receipt?.[0]
      if(receipt?.length!==1||item?.eventId!==key||item?.photoId!==key||!item?.fileId||
        item?.fileName!==photo.fileName||item.stage!==photo.stage||!item.pdvFolderId)return reply(502)
      return reply(200,{visit:id,photo:p.id,hash:p.hash,proof:sign(key)})
    }
    const v=JSON.parse(bytes.toString())
    check(ready(v)&&v.photos[0].step===0&&v.photos.at(-1).step===5)
    for(const [i,p] of v.photos.entries()){
      const expected=sign(meta(v,p,i).eventId)
      check(validHash(p.proof)&&timingSafeEqual(Buffer.from(p.proof),Buffer.from(expected)))
    }
    const visitId='RESERVA-'+v.id,key='reserva-final-'+v.id
    const row={ID_VISITA:visitId,PROMOTOR:'TESTE RESERVA',PDV:v.store,STATUS:'CONCLUIDA - '+v.photos.length+' FOTOS'}
    const {response,receipt}=await run(key,'finalize',{eventType:'VISIT_FINALIZE',visitId,
      idempotencyKey:key,eventId:key,row})
    if(response)return response
    if(!receipt?.rowId||!['created','updated'].includes(receipt.rowAction))return reply(502)
    return reply(200,{visit:v.id,complete:true,ids:v.photos.map(p=>p.id)})
  }catch(e){return reply(e instanceof SyntaxError||e instanceof RangeError||e instanceof TypeError&&e.message.includes('undefined')?400:502)}
}