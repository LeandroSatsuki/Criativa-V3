import {mobileFiles} from '../mobile.mjs'
import {buildRoutes,origin,alias} from './build-routes.mjs'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {join} from 'node:path'
import assert from 'node:assert/strict'

export async function buildVisits(dir,readAllow,allow,until){
  assert(Object.keys(allow).length&&Object.entries(allow).every(([hash,bound])=>
    /^[a-f0-9]{64}$/.test(hash)&&!readAllow[hash]&&Object.values(readAllow).includes(bound)))
  await buildRoutes(dir,readAllow,until)
  const read=file=>readFile(new URL(file,import.meta.url),'utf8')
  const pub=join(dir,'public','visitas'),internal=join(dir,'private')
  await mkdir(pub)
  const web=await mobileFiles()
  delete web._headers
  web['index.html']=web['index.html'].replaceAll('="/','="/visitas/')
    .replace('Envio simulado · Só fotos de teste','Teste de visitas · Fotos e registros apenas na homologação')
    .replace('Promotor: Teste local','Reserva')
    .replace('As fotos ficam apenas neste aparelho.','Use imagens de teste. Continue registrando as visitas oficiais no app de produção.')
  web['app.mjs']=web['app.mjs'].replace('/^[a-f0-9]{24}--','/^'+alias+'--')
    .replace('await vault.finish(v)','await vault.finish(v); queue.queued()')
    .replace('Visita salva no aparelho. Envio simulado.','Visita salva. Aguarde a confirmação do Google de teste.')
    .replace('Envios simulados','Envios de teste')
    .replace("navigator.serviceWorker.register('/sw.mjs')","navigator.serviceWorker.register('/visitas/sw.mjs',{type:'module'}).catch(()=>navigator.serviceWorker.register('/visitas/offline.mjs'))")
    .replace('if(navigator.serviceWorker.controller)',"if(navigator.serviceWorker.controller?.scriptURL.includes('/visitas/'))")
    .replace('Pronto para uso offline','Acesso offline após confirmar o roteiro de hoje')
  web['storage.mjs']=web['storage.mjs'].replace('criativa-reserva-laboratorio-v1','criativa-visitas-v1')
    .replace('next.sent++','next.photos[next.sent].proof=receipt.proof; next.sent++')
  const client=await read('client.mjs')
  const begin=client.indexOf('export async function sendOne')
  assert(begin>=0)
  web['sync.mjs']=[(await read('visit-client.mjs')).replace('VISIT_UNTIL',String(until)),
    client.slice(begin).replace('/.netlify/functions/reserva','/.netlify/functions/visitas'),
    await read('daily.mjs'),await read('queue.mjs')].join('\n')
  web['offline.mjs']=web['sw.mjs'].replace('reserva-mobile-1','visitas-reserva-'+Date.now())
    .replace("name.startsWith('reserva-shell-')","name.startsWith('visitas-reserva-')")
    .replace("'/sync.mjs']","'/sync.mjs'].map(path=>'/visitas'+path)")
  web['sw.mjs']=`import {connectVisit,runBackground} from './sync.mjs'
self.addEventListener('sync',event=>{
  if(event.tag!=='reserva-pending')return
  event.waitUntil((async()=>{
    const vault=await connectVisit()
    if(!vault)return
    try{await runBackground(vault,self.clients)}finally{vault.close()}
  })())
})
`+web['offline.mjs']
  assert(web['app.mjs'].includes('queue.queued()')&&web['storage.mjs'].includes('proof=receipt.proof'))
  assert(web['offline.mjs'].includes("'/visitas'+path")&&web['app.mjs'].includes('/^'+alias+'--'))
  assert(!Object.values(web).some(s=>/simulad|criativa-field-ops|run\.app|RESERVA_INGRESS/i.test(s)))
  for(const [file,body] of Object.entries(web))await writeFile(join(pub,file),body)
  for(const file of ['visits.mjs','reserva.mjs']){
    const source=(await read(file)).replace('../web/model.mjs','../public/visitas/model.mjs')
      .replaceAll('RESERVA_INGRESS','RESERVA_FIELD_INGRESS').replaceAll('RESERVA_SIGN','RESERVA_FIELD_SIGN')
    await writeFile(join(internal,file),source)
  }
  await writeFile(join(dir,'functions','visitas.mjs'),"import {visits} from '../private/visits.mjs'\nexport const handler=visits("+JSON.stringify({allow,until,origin})+")\n")
}
