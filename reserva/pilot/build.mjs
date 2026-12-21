import {mobileFiles} from '../mobile.mjs'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {join} from 'node:path'
import assert from 'node:assert/strict'

export async function build(dir,hash,until){
  assert(/^[a-f0-9]{64}$/.test(hash)&&Number.isSafeInteger(until)&&until>Date.now())
  const web=await mobileFiles()
  const source=file=>readFile(new URL(file,import.meta.url),'utf8')
  const sync=web['sync.mjs']
  web['sync.mjs']=(await source('client.mjs')).replace('INVITE_HASH',hash).replace('INVITE_UNTIL',String(until))+
    sync.slice(sync.indexOf('export function schedule('))
      .replace('Simulação concluída. Fotos conferidas neste aparelho.','Google confirmou as fotos e o registro na planilha de teste.')
      .replace('15000','25000')
  web['index.html']=web['index.html'].replace('Envio simulado','Google Drive e planilha de teste')
    .replace('As fotos ficam apenas neste aparelho.','Ao finalizar, as fotos vão para o Google Drive de homologação.')
    .replace('Teste local','Teste Reserva')
  web['app.mjs']=web['app.mjs'].replace('import {schedule}', 'import {schedule,authorized}')
    .replace('vault=await openVault()',`if(!await authorized()){
    view.textContent='Abra o convite válido de homologação para iniciar o teste.'
    return
  }
  vault=await openVault()`)
    .replace('Visita salva no aparelho. Envio simulado.','Visita salva. Aguarde a confirmação do Google.')
    .replace('Envios simulados','Envios de teste')
  web['storage.mjs']=web['storage.mjs'].replace('criativa-reserva-laboratorio-v1','criativa-reserva-google-v1')
    .replace('next.sent++','next.photos[next.sent].proof=receipt.proof; next.sent++')
  web['sw.mjs']=web['sw.mjs'].replace('reserva-mobile-1','reserva-google-1')
  assert(web['storage.mjs'].includes('proof=receipt.proof')&&web['app.mjs'].includes('await authorized()'))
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