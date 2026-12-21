import {stores,industries,steps,fresh,group,completed,validQty} from './model.mjs'
import {openVault} from './storage.mjs'
import {camera,capture} from './camera.mjs'
import {schedule} from './sync.mjs'

const $=id=>document.getElementById(id)
const view=$('view')
let v, draft, vault, queue, openCamera, preview, busy=false, generation=0
const message=text=>{$('message').textContent=text}
async function status(text){
  $('network').textContent=navigator.onLine?'Conectado':'Sem conexão'
  if(typeof text==='string')$('sync').textContent=text
  try{
    const n=await vault.pending()
    $('count').textContent=n===1?'1 envio pendente':n+' envios pendentes'
  }catch{$('count').textContent='Fila indisponível'}
}
async function work(action){
  if(busy)return
  busy=true
  queue.pause()
  view.disabled=true
  message('')
  try{
    await action()
    render()
  }catch(err){
    message(err.name==='QuotaExceededError'?'Sem espaço para salvar. Preserve os dados do app.':
      err instanceof DOMException?'Não foi possível salvar. Confira a visita antes de continuar.':err.message)
  }finally{
    busy=false
    view.disabled=false
    queue.resume()
  }
}
async function save(patch,photo){
  draft=v=await vault.save(v,patch,photo)
}
function onPhoto(source){
  return work(async()=>{
    const photo=await capture(source,v.store)
    const patch=v.step===0?{step:1}:{}
    if(v.step===2)patch.stock={...v.stock,[v.industry]:$('quantity').value}
    await save(patch,photo)
    message('Foto salva neste aparelho.')
  })
}
function el(tag,text,css=''){
  const node=document.createElement(tag)
  node.textContent=text
  node.className=css
  view.append(node)
  return node
}
function button(label,fn,css=''){
  const btn=el('button',label,css)
  btn.setAttribute('aria-label',label)
  btn.onclick=fn
  return btn
}
const go=(text,patch)=>button(text,()=>work(()=>save(patch)))
function home(){v=null;message('');render()}

function photos(){
  const list=group(v)
  const limit=[0,5].includes(v.step)?1:30
  if(list.length){
    const img=el('img','')
    img.alt='Última foto salva'
    const stamp=generation
    vault.photo(v,list.at(-1)).then(blob=>{
      if(stamp!==generation)return
      if(!blob){message('Imagem indisponível. Registro preservado.');return}
      preview=URL.createObjectURL(blob)
      img.src=preview
    }).catch(()=>{if(stamp===generation)message('Não foi possível abrir a prévia.')})
    el('p',list.length===1?'1 foto salva':list.length+' fotos salvas')
  }
  if(list.length<limit){
    button('Abrir câmera',openCamera)
    const label=el('label','Usar câmera do aparelho','file secondary')
    const input=document.createElement('input')
    input.type='file'
    input.accept='image/*'
    input.setAttribute('capture','environment')
    input.onchange=()=>{
      const file=input.files?.[0]
      input.value=''
      if(file)void onPhoto(file)
    }
    label.append(input)
  }
}

function render(){
  generation++
  if(preview)URL.revokeObjectURL(preview)
  preview=null
  view.replaceChildren()
  void status()
  if(!v){
    el('small','Roteiro de teste')
    el('h1','Suas lojas')
    for(const store of stores){
      const current=draft?.store===store
      const btn=button(store+(current?' · Retomar visita':''),()=>{
        v=draft||fresh(store)
        message('')
        render()
      },'store')
      btn.disabled=!!draft&&!current
    }
    if(draft)el('p','Retome a visita em andamento para concluir o registro.')
    return
  }
  el('small',v.store)
  const i=v.industry
  if(v.step===1&&!i){
    el('h1','Escolha a indústria')
    for(const name of industries){
      if(!completed(v,name))go(name,{industry:name})
    }
    if(industries.some(name=>completed(v,name)))go('Ir para saída',{step:5})
  }else{
    el('h1',steps[v.step]+(i?' · '+i:''))
    const hasPhoto=group(v).length>0
    if(v.step===0){
      el('p','Fotografe a fachada para iniciar a visita.')
      photos()
    }else if(v.step===2){
      const label=el('label','Quantidade em estoque')
      const qty=el('input','')
      qty.id='quantity'
      label.htmlFor=qty.id
      qty.inputMode='numeric'
      qty.maxLength=6
      qty.value=v.stock[i]||''
      el('p','Foto opcional')
      photos()
      button('Salvar estoque',()=>{
        if(!validQty(qty.value))return message('Informe a quantidade em números.')
        void work(()=>save({stock:{...v.stock,[i]:qty.value},step:3}))
      })
    }else if(v.step===4){
      if(!hasPhoto)go('Sem trocas',{returns:{...v.returns,[i]:false},industry:null,step:1})
      el('p','Se houver trocas, fotografe os produtos.')
      photos()
      if(hasPhoto)go('Salvar trocas',{returns:{...v.returns,[i]:true},industry:null,step:1})
    }else if(v.step===5){
      el('p',v.photos.length+' fotos na visita. '+(hasPhoto?'Confira e finalize.':'Registre a saída.'))
      photos()
      if(hasPhoto)button('Finalizar visita',()=>work(async()=>{
        await vault.finish(v)
        draft=v=null
        message('Visita salva. O envio ao laboratório é automático.')
      }))
    }else{
      photos()
      if(hasPhoto)go('Continuar',{step:v.step+1})
    }
  }
  button('Voltar às lojas',home,'secondary')
}

async function start(){
  if(location.hostname!=='127.0.0.1')throw new Error('Somente laboratório local')
  vault=await openVault()
  draft=await vault.active()
  queue=schedule(vault,status)
  openCamera=camera($('camera'),queue,onPhoto,message)
  window.addEventListener('offline',status)
  window.addEventListener('online',status)
  render()
  if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.mjs').catch(()=>message('Mantenha a conexão para reabrir a reserva.'))
}
start().catch(()=>{
  view.textContent='Não foi possível abrir os registros locais. Reabra sem limpar os dados.'
})