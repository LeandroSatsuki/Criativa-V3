// No external traffic. Simulate a signed daily route and receipts.
import assert from 'node:assert/strict'
import {visits} from './visits.mjs'
import {binding,digest} from './roster.mjs'
const token='v.'+'1'.repeat(64),other='v.'+'2'.repeat(64),origin='https://test.invalid'
const allow={[digest(token)]:binding({A:'1',C:'user'}),[digest(other)]:binding({A:'2',C:'other'})}
const until=Date.now()+360000
Object.assign(process.env,{RESERVA_ROUTE_SOURCE:'a'.repeat(32),RESERVA_INGRESS:'test',RESERVA_SIGN:'test'})
const handler=visits({allow,origin,until})
const post=(h,body='')=>handler({httpMethod:'POST',body,headers:{origin,'x-reserva':token,...h}})
const columns={
  PROMOTORES:['ID','NOME','USUARIO','REGIONAL','ROLE','STATUS'],
  CADASTRO_LOJAS:['ID_LOJA','NOME_LOJA','REGIONAL_LOJA','ID_PROMOTOR_RESPONSAVEL','Segunda','Terça','Quarta','Quinta','Sexta','Sábado','ROTA_PROMOTOR_ID','ROTA_PROMOTOR_IDS_ADICIONAIS'],
  INDUSTRIAS:['INDUSTRIAS']
}
const values={PROMOTORES:['1','Nome','user','','','ATIVO'],CADASTRO_LOJAS:['31','São José','Sul','',...Array(6).fill('X'),'2','1'],INDUSTRIAS:['Açaí']}
let lookups=0,visitId
const pack=data=>encodeURIComponent(JSON.stringify(data))
globalThis.fetch=async(url,options)=>{
  if(url instanceof URL){
    assert.equal(url.origin,'https://docs.google.com')
    assert.equal(options.method,'GET')
    const name=url.searchParams.get('sheet')
    const keys=url.searchParams.get('tq').slice(7).split(',')
    return Response.json({status:'ok',table:{cols:keys.map((id,i)=>({id,label:columns[name][i]})),rows:[{c:values[name].map(v=>({v}))}]}})
  }
  assert(url.startsWith('https://criativa-sync-ingress-homolog-akir22dqja-rj.a.run.app/v1/ingress/jobs/'))
  const id=url.split('/').at(-1)
  lookups++
  return Response.json({ok:true,state:'completed',id,receipt:[{eventId:id,photoId:id,fileId:'test',pdvFolderId:'test',fileName:visitId+'-1-FACHADA.jpg',stage:'FACHADA'}]})
}
const realNow=Date.now
Date.now=()=>Date.parse('2026-12-21T15:00:00Z')
// The service uses new Date() for the weekday.
const RealDate=Date
globalThis.Date=class extends RealDate{constructor(...args){super(...(args.length?args:[Date.now()]))}}
const route=await visits({allow,origin,until:Date.now()+86400000*3})({httpMethod:'POST',headers:{origin,'x-reserva':token,'x-route':'today'}})
assert.equal(route.statusCode,200)
const a=JSON.parse(route.body).stores[0]
assert.equal(a.name,'São José')
assert.deepEqual(a.industries,['Açaí'])
const id=crypto.randomUUID()
visitId='RESERVA-'+id+'-'+a.proof.slice(0,16)
const v={id,store:a.name,start:Date.now(),index:0,p:{id:crypto.randomUUID(),industry:null,step:0,hash:'a'.repeat(64)}}
globalThis.Date=RealDate
Date.now=realNow
const headers={'x-assignment':pack(a),'x-photo':pack(v)}
for(const patch of [{'x-assignment':pack({...a,name:'other'})},{'x-reserva':other},{'x-reserva':'r.'+'1'.repeat(64)}]){
  assert.equal((await post({...headers,...patch})).statusCode,403)
}
assert.equal(lookups,0)
Date.now=()=>v.start+86400000
const later=visits({allow,origin,until:Date.now()+86400000})
assert.equal((await later({httpMethod:'POST',headers:{origin,'x-reserva':token,...headers}})).statusCode,200)
Date.now=realNow
assert.equal(lookups,1)
console.log('PASS signed shared store, accented names, identity separation and next-day recovery')
