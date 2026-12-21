// Generate locally, outside the site and the repository. No network or auto-send.
import {writeFile,mkdir} from 'node:fs/promises'
import {join} from 'node:path'
import {origin} from './build-routes.mjs'
import {binding,eligible} from './roster.mjs'
const escape=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export async function invitations(dir,people,{tokens,until}){
  const profiles=people.filter(eligible).sort((a,b)=>a.B.localeCompare(b.B,'pt-BR'))
  const names=new Set()
  const items=profiles.map(p=>{
    const token=tokens[binding(p)]
    const file=p.C.toLowerCase().replace(/[^a-z0-9_.-]/g,'_')
    if(!/^v\.[a-f0-9]{64}$/.test(token)||!file||names.has(file))throw Error('Check profile')
    names.add(file)
    const link=origin+'/visitas/#'+token
    return {name:p.B,file,link}
  })
  await mkdir(dir,{recursive:true})
  for(const item of items)await writeFile(join(dir,item.file+'.txt'),item.link+'\n')
  const expiry=new Date(until).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'})
  const list=items.map(({name,file,link})=>`<article><div><strong>${escape(name)}</strong><small>${escape(file)}</small></div>
<button>Copiar link</button><button class="message">Copiar mensagem</button><a href="${link}" target="_blank" rel="noreferrer">Abrir teste</a></article>`).join('')
  await writeFile(join(dir,'Convites.html'),`<!doctype html><html lang="pt-BR"><meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
  <title>Reserva · Convites individuais</title>
  <style>
  *{box-sizing:border-box}body{background:#f6f8fb;color:#132038;font:16px/1.4 system-ui;margin:30px auto;padding:0 16px;max-width:970px}
  h1{margin:8px 0}header{background:#f6f8fb;position:sticky;top:0;padding:15px 0}
  b,#notice{color:#08694e}article{display:flex;gap:10px;align-items:center;background:white;margin:8px 0;padding:18px;border-radius:16px;flex-wrap:wrap}
  article div{flex:1;min-width:200px}small{display:block;color:#405571}
  button,a,input,textarea{border:1px solid #cbd4de;background:white;color:inherit;font:inherit;border-radius:10px;padding:10px;cursor:pointer}
  button.message{background:#15223a;color:white}input,textarea{display:block;width:100%;cursor:text}textarea[hidden],article[hidden]{display:none}
  </style><header><b>CRIATIVA · HOMOLOGAÇÃO</b><h1>Convites para testar visitas</h1>
  Somente para o responsável. Cada link dá acesso ao roteiro de uma pessoa. Envie apenas o link individual. Validade até ${expiry} (Brasília).
  <p><input type="search" placeholder="Buscar nome ou login" aria-label="Buscar nome ou login"></p>
  <div id="notice" role="status">Escolha uma pessoa e copie a mensagem para o WhatsApp.</div><textarea hidden readonly rows="5"></textarea></header>
  <main>${list}</main>
  <script>
  const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()
  const note=document.querySelector('#notice'),field=document.querySelector('textarea')
  document.querySelector('input').oninput=e=>{
    field.hidden=true
    note.textContent='Confira o nome antes de copiar.'
    for(const row of document.querySelectorAll('article'))row.hidden=!norm(row.firstElementChild.textContent).includes(norm(e.target.value))
  }
  document.querySelector('main').onclick=async e=>{
    if(e.target.tagName!=='BUTTON')return
    const row=e.target.closest('article'),name=row.querySelector('strong').textContent,link=row.querySelector('a').href
    const text=e.target.classList.contains('message')?'Olá, '+name+'! Este é seu link individual para testar a reserva. Abra no Chrome com internet e use apenas fotos de teste. Se a câmera pedir, escolha “Permitir ao acessar o site”. Continue fazendo as visitas oficiais no aplicativo de sempre. Não encaminhe este link.\\n\\n'+link:link
    field.hidden=true
    try{await navigator.clipboard.writeText(text);note.textContent='Copiado para '+name+'. Cole na conversa individual.'}
    catch{field.value=text;field.hidden=false;field.select();note.textContent='Selecione e copie o texto de '+name+'.'}
  }
  </script></html>`)
  return items.length
}
