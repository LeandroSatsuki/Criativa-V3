import {mobileFiles,site} from '../mobile.mjs'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {join} from 'node:path'
import {stripTypeScriptTypes} from 'node:module'
import assert from 'node:assert/strict'
export const alias='roteiros'
export const origin='https://'+alias+'--'+site+'.netlify.app'
export async function buildRoutes(dir,allow,until){
  assert(Number.isSafeInteger(until)&&until>Date.now())
  assert(Object.keys(allow).length&&Object.entries(allow).every(pair=>pair.every(s=>/^[a-f0-9]{64}$/.test(s))))
  const web=await mobileFiles()
  const read=file=>readFile(new URL(file,import.meta.url),'utf8')
  web['app.mjs']=web['app.mjs'].replace('/^[a-f0-9]{24}--','/^'+alias+'--')
  assert(web['app.mjs'].includes('/^'+alias+'--')&&web['app.mjs'].includes('sync.startRoutes'))
  web['index.html']=web['index.html'].replace('Envio simulado · Só fotos de teste','Somente consulta · Registre as visitas no aplicativo oficial')
    .replace('Promotor: Teste local','Reserva').replaceAll('Sair do teste','Sair da consulta')
  web['sync.mjs']=(await read('route-client.mjs')).replace('ROUTE_UNTIL',String(until))+'\n'+await read('daily.mjs')
  web['sw.mjs']=web['sw.mjs'].replaceAll('reserva-mobile-1','reserva-shell-route-'+Date.now())
  web['camera.mjs']=web['camera.mjs'].replace('Permita a câmera no navegador ou use a do aparelho.','Autorize a câmera nas permissões do site.').replace('Use a câmera do aparelho abaixo.','Feche outros apps que usam a câmera e tente novamente.')
  web['style.css']+='\narticle.store.row{justify-content:flex-start;overflow-wrap:anywhere}article.store .location{flex-shrink:0}\n'
  const pub=join(dir,'public'),fn=join(dir,'functions'),internal=join(dir,'private')
  await mkdir(dir)
  for(const d of [pub,fn,internal])await mkdir(d)
  for(const [file,body] of Object.entries(web))await writeFile(join(pub,file),body)
  await writeFile(join(internal,'rule.mjs'),stripTypeScriptTypes(await read('../../netlify/functions/_shared/store-routes.ts')))
  const source=(await read('roster.mjs')).replace('../../netlify/functions/_shared/store-routes.ts','./rule.mjs').replace('../web/model.mjs','../public/model.mjs')
  await writeFile(join(internal,'roster.mjs'),source)
  await writeFile(join(fn,'roteiro.mjs'),"import {receiver} from '../private/roster.mjs'\nexport const handler=receiver("+JSON.stringify({allow,until,origin})+")\n")
  await writeFile(join(dir,'netlify.toml'),'[build]\npublish="public"\nfunctions="functions"\n[functions]\nnode_bundler="esbuild"\n')
}
