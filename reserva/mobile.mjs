// Assemble only the public mobile lab assets. The local receiver stays on the PC.
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'

export const site='criativa-reserva-7m42'
const files=['index.html','style.css','app.mjs','storage.mjs','model.mjs','camera.mjs','sw.mjs','sync.mjs']
const replace=(text,from,to)=>{
  assert(text.includes(from),'Unexpected laboratory source: '+from)
  return text.replace(from,to)
}
const localCheck=`// Verify one stored image at a time, without an upload endpoint.
export async function sendOne(vault,v,signal){
  const p=v.photos[v.sent]
  if(!p)return vault.acknowledge(v,{visit:v.id,complete:true,ids:v.photos.map(x=>x.id)})
  const blob=await vault.photo(v,p)
  if(!blob?.size)throw new Error('Foto local indisponível')
  const digest=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer())
  if(signal.aborted)throw new Error('Conferência adiada')
  const hash=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')
  return vault.acknowledge(v,{visit:v.id,photo:p.id,hash})
}

`

export async function mobileFiles(){
  const assets={}
  for(const file of files)assets[file]=(await readFile(new URL('./web/'+file,import.meta.url),'utf8')).replaceAll('\r\n','\n')
  let html=replace(assets['index.html'],'Use apenas fotos fictícias','Envio simulado · Só fotos de teste')
  html=replace(html,'Os registros ficam neste computador.','As fotos ficam apenas neste aparelho.')
  assets['index.html']=replace(html,'</aside>','</aside><small id="offline" role="status">Preparando acesso offline…</small>')
  let app=replace(assets['app.mjs'],"if(location.hostname!=='127.0.0.1')throw new Error('Somente laboratório local')",
    "if(location.protocol!=='https:' || !/^[a-f0-9]{24}--"+site+"[.]netlify[.]app$/.test(location.hostname))throw new Error('Endereço de teste inválido')")
  app=replace(app,'Visita salva. O envio ao laboratório é automático.','Visita salva no aparelho. Envio simulado.')
  app=replace(app,'Envios pendentes','Envios simulados')
  app=replace(app,"if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.mjs').catch(()=>message('Mantenha a conexão para reabrir a reserva.'))",`
  const offline=$('offline')
  const unavailable=()=>{offline.textContent='Mantenha a conexão para reabrir.'}
  if(!('serviceWorker' in navigator))return unavailable()
  const ready=()=>{if(navigator.serviceWorker.controller)offline.textContent='Pronto para uso offline'}
  navigator.serviceWorker.addEventListener('controllerchange',ready)
  ready()
  navigator.serviceWorker.register('/sw.mjs').then(ready).catch(unavailable)`)
  assets['app.mjs']=app
  const sync=assets['sync.mjs']
  const start=sync.indexOf('export function schedule(')
  assert(start>0)
  assets['sync.mjs']=localCheck+replace(sync.slice(start),'Visita recebida no laboratório.','Simulação concluída. Fotos conferidas neste aparelho.')
  assets['sw.mjs']=replace(assets['sw.mjs'],'reserva-shell-3','reserva-mobile-1')
  assets['style.css']+='\n#offline{margin-bottom:16px}\n'
  assets['_headers']=`/*
  X-Robots-Tag: noindex, nofollow, noarchive
  Referrer-Policy: no-referrer
  X-Content-Type-Options: nosniff
  Permissions-Policy: camera=(self), microphone=(), geolocation=()
  Content-Security-Policy: default-src 'self'; img-src 'self' blob:; media-src 'self' blob:; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'; connect-src 'self'
  Cache-Control: no-cache
`
  for(const [name,body] of Object.entries(assets)){
    assert(!/criativa-field-ops|\/api\/|\/lab\/|127\.0\.0\.1|https?:\/\/(?!www\.w3\.org)/.test(body),name)
    if(name!=='sw.mjs')assert(!/\bfetch\s*\(/.test(body),name)
  }
  return assets
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  const dir=process.argv[2]
  assert(dir,'Informe uma nova pasta de destino')
  const files=await mobileFiles()
  await mkdir(dir)
  for(const [name,body] of Object.entries(files))await writeFile(join(dir,name),body,{flag:'wx'})
}