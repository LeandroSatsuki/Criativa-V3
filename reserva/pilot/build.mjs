import {mobileFiles} from '../mobile.mjs'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {join} from 'node:path'
import assert from 'node:assert/strict'

export async function build(dir,hash,until){
  assert(/^[a-f0-9]{64}$/.test(hash)&&Number.isSafeInteger(until)&&until>Date.now())
  const web=await mobileFiles()
  const source=file=>readFile(new URL(file,import.meta.url),'utf8')
  web['sync.mjs']=(await source('client.mjs')).replace('INVITE_HASH',hash).replace('INVITE_UNTIL',String(until))+
    await source('queue.mjs')+'\n'+(await source('daily.mjs')).replace('INVITE_HASH',hash)
  web['index.html']=web['index.html'].replace('Envio simulado','Google Drive e planilha de teste')
    .replace('As fotos ficam apenas neste aparelho.','Ao finalizar, as fotos vão para o Google Drive de homologação.')
    .replace('Teste local','Teste Reserva')
  web['app.mjs']=web['app.mjs']
    .replace('vault=await openVault()',`vault=await openVault(true)\n  if(!await sync.authorized(vault)){
    view.textContent='Abra o convite válido de homologação para iniciar o teste.'
    return
  }`)
    .replace("navigator.serviceWorker.register('/sw.mjs')","navigator.serviceWorker.register('/sw.mjs',{type:'module'}).catch(()=>navigator.serviceWorker.register('/offline.mjs'))")
    .replace('await vault.finish(v)','await vault.finish(v); queue.queued()')
    .replace('Visita salva no aparelho. Envio simulado.','Visita salva. Aguarde a confirmação do Google.')
    .replace('Envios simulados','Envios de teste')
    .replace('Pronto para uso offline','Acesso offline após confirmar o roteiro de hoje')
  web['storage.mjs']=web['storage.mjs'].replace('criativa-reserva-laboratorio-v1','criativa-reserva-google-v1')
    .replace('withInvite=false','withInvite=true')
    .replace('next.sent++','next.photos[next.sent].proof=receipt.proof; next.sent++')
  web['offline.mjs']=web['sw.mjs'].replace('reserva-mobile-1','reserva-google-3')
  web['sw.mjs']=`import {openVault} from './storage.mjs'
import {runBackground} from './sync.mjs'
self.addEventListener('sync',event=>{
  if(event.tag!=='reserva-pending')return
  event.waitUntil((async()=>{
    const vault=await openVault(true)
    try{await runBackground(vault,self.clients)}finally{vault.close()}
  })())
})
`+web['offline.mjs']
  assert(web['storage.mjs'].includes('proof=receipt.proof')&&web['app.mjs'].includes('await sync.authorized(vault)')&&web['app.mjs'].includes('queue.queued()'))
  assert(!Object.values(web).some(s=>/simulad|criativa-field-ops|run\.app|RESERVA_INGRESS/i.test(s)))
  const output=join(dir,'public'),functions=join(dir,'functions')
  await mkdir(dir)
  await mkdir(output)
  await mkdir(functions)
  for(const [file,content] of Object.entries(web))await writeFile(join(output,file),content)
  await writeFile(join(functions,'reserva.mjs'),(await source('reserva.mjs')).replace(
    "from '../web/model.mjs'","from '../public/model.mjs'"))
  await writeFile(join(dir,'netlify.toml'),'[build]\npublish="public"\nfunctions="functions"\n[functions]\nnode_bundler="esbuild"\n')
}