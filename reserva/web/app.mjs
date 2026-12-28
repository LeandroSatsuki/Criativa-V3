import {stores,industries as sampleIndustries,fresh,group,completed,validQty} from './model.mjs'
import {openVault} from './storage.mjs'
import {camera,capture} from './camera.mjs'
import * as sync from './sync.mjs'

const $=id=>document.getElementById(id)
const view=$('view')
const titles=['Capturar Fachada','Fotos de Antes','Check de Estoque','Fotos de Depois','Trocas e Avarias','Finalizar Visita']
const labels=['','1. Antes','2. Estoque','3. Depois','4. Trocas','5. Finalização da Visita']
const icons=['photo','photo','box','photo','swap','send']
let v,draft,vault,queue,openCamera,preview,busy=false,generation=0
let routeStores=stores,routeDate,dayGate
const industriesFor=()=>v?.assignment?.industries||sampleIndustries
const keyOf=store=>store?.id||store
const labelOf=store=>store?.name||store
let screen='dashboard',returnsChoice=null,nativeFirst=false
const message=text=>{$('message').textContent=text}
function el(parent,tag,text='',css=''){
  const node=document.createElement(tag)
  node.textContent=text
  node.className=css
  parent.append(node)
  return node
}
function icon(node,id){
  const ns='http://www.w3.org/2000/svg'
  const svg=document.createElementNS(ns,'svg')
  svg.setAttribute('viewBox','0 0 24 24')
  svg.setAttribute('aria-hidden','true')
  const use=document.createElementNS(ns,'use')
  use.setAttribute('href','#'+id)
  svg.append(use)
  node.prepend(svg)
}
function button(parent,label,fn,css='',glyph){
  const b=el(parent,'button',label,css)
  b.setAttribute('aria-label',label)
  b.onclick=fn
  if(glyph)icon(b,glyph)
  return b
}
async function status(text){
  $('network').textContent=navigator.onLine?'Conectado':'Sem conexão'
  if(typeof text==='string')$('sync').textContent=text
  try{
    const n=await vault.pending()
    $('count').textContent=n===1?'1 envio pendente':n+' envios pendentes'
    const live=$('queueReport')
    if(live)live.textContent=$('count').textContent+' · '+$('sync').textContent
    $('badge').hidden=!n
    $('badge').textContent=n>9?'9+':String(n)
  }catch{$('count').textContent='Fila indisponível'}
}
async function work(action){
  if(busy)return false
  busy=true
  queue.pause()
  view.disabled=true
  message('')
  try{
    await action()
    if($('camera').hidden)render()
    return true
  }catch(err){
    message(err.name==='QuotaExceededError'?'Sem espaço para salvar. Preserve os dados do app.':
      err instanceof DOMException?'Não foi possível salvar. Confira a visita antes de continuar.':err.message)
    return false
  }finally{
    busy=false
    view.disabled=false
    if($('camera').hidden)queue.resume()
  }
}
async function save(patch,photo){
  draft=v=await vault.save(v,patch,photo)
}
function onPhoto(source){
  return work(async()=>{
    const photo=await capture(source,v.store)
    const patch={}
    if(v.step===2)patch.stock={...v.stock,[v.industry]:$('quantity').value}
    await save(patch,photo)
    if($('camera').hidden)message('Foto salva neste aparelho.')
  })
}
function navigate(next){
  if(busy||!$('camera').hidden)return
  screen=next
  returnsChoice=null
  message('')
  render()
}
function advance(patch){
  return work(async()=>{
    await save(patch)
    screen='dashboard'
    returnsChoice=null
  })
}
function back(fn){button(view,'Voltar',fn,'back','back')}
function panel(settings){
  if(busy||!$('camera').hidden)return
  const details=$('details')
  details.replaceChildren()
  if(settings){
    $('panelTitle').textContent='Preferências do aparelho'
    const label=el(details,'label','Usar câmera do aparelho por padrão','row')
    const input=el(label,'input')
    input.type='checkbox'
    input.checked=nativeFirst
    input.onchange=()=>{
      nativeFirst=input.checked
      try{localStorage.setItem('reserva-native',String(nativeFirst))}catch{}
      for(const node of document.querySelectorAll('.capture'))node.classList.toggle('native',nativeFirst)
    }
  }else{
    $('panelTitle').textContent='Envios pendentes'
    const report=el(details,'p',$('count').textContent+' · '+$('sync').textContent,'card')
    report.id='queueReport'
    report.setAttribute('role','status')
    button(details,'Atualizar status',async()=>{
      await status()
      queue.resume()
    })
  }
  $('panel').showModal()
}
function picker(parent,box=false){
  const node=el(parent,'div','', 'capture'+(nativeFirst?' native':''))
  const btn=button(node,box?'Abrir câmera':'Adicionar foto',()=>{
    if(!busy&&$('camera').hidden)void openCamera(box?undefined:()=>30-group(v).length)
  },box?'frame':'add',box?'photo':'plus')
  if(box){
    btn.lastChild.remove()
    if(v.step===0&&!nativeFirst)navigator.permissions?.query({name:'camera'}).then(p=>{
      if(node.isConnected&&p.state==='prompt')el(node,'p','Quando o Chrome perguntar, escolha “Permitir ao acessar o site”.')
      if(node.isConnected&&p.state==='denied')node.classList.add('native')
    }).catch(()=>{})
  }
  const label=el(node,'label','Usar câmera do aparelho','file')
  const input=el(label,'input')
  input.type='file'
  input.accept='image/*'
  input.setAttribute('capture','environment')
  input.onchange=()=>{
    const file=input.files?.[0]
    input.value=''
    if(file)void onPhoto(file)
  }
}
function image(parent,list,box){
  const img=el(parent,'img','',box?'frame':'preview')
  let index=list.length-1,previous,recent,page
  if(!box){
    const controls=el(parent,'div','','row pager')
    previous=button(controls,'Anteriores',()=>show(index-1),'','back')
    page=el(controls,'small')
    recent=button(controls,'Recentes',()=>show(index+1),'','back')
  }
  function show(position){
    const stamp=++generation
    index=position
    if(page){
      page.textContent=(index+1)+'/'+list.length
      previous.disabled=index===0
      recent.disabled=index===list.length-1
    }
    if(preview)URL.revokeObjectURL(preview)
    preview=null
    img.removeAttribute('src')
    img.alt='Foto '+(index+1)+' de '+list.length
    vault.photo(v,list[index]).then(blob=>{
      if(stamp!==generation)return
      if(!blob){message('Imagem indisponível. Registro preservado.');return}
      preview=URL.createObjectURL(blob)
      img.src=preview
    }).catch(()=>{if(stamp===generation)message('Não foi possível abrir a prévia.')})
  }
  show(index)
}
function photos(parent,description){
  const list=group(v)
  if(!description){
    if(list.length)image(parent,list,true)
    else picker(parent,true)
    return
  }
  const card=el(parent,'div','','card attach')
  const info=el(card,'div')
  el(info,'small','Anexar fotos')
  el(info,'p',description)
  if(list.length<30)picker(card)
  if(list.length)image(card,list,false)
}
function route(){
  back(()=>{v=draft;navigate(draft&&!draft.step?'step':'dashboard')})
  const top=el(view,'div','','center')
  icon(el(top,'div','','mark big'),'logo')
  el(top,'h1','Minha Rota')
  el(top,'small','Selecione o PDV para atendimento','wide')
  const list=el(view,'div','','stores')
  const saved=draft?.assignment||draft?.store
  const choices=draft?[saved,...routeStores.filter(s=>keyOf(s)!==keyOf(saved))]:routeStores
  if(!choices.length)el(list,'p','Nenhuma loja no roteiro de hoje.','card')
  for(const item of choices){
    const store=labelOf(item)
    const current=!!draft&&keyOf(saved)===keyOf(item)
    const b=button(list,store+(current?' · Retomar visita':''),()=>{
      v=draft||{...fresh(store),routeDate,assignment:item.id?item:undefined}
      navigate('step')
    },'card store')
    b.disabled=!!draft&&!current
    b.replaceChildren()
    icon(el(b,'span','','location'),'pin')
    const info=el(b,'span',store)
    el(info,'small',item.id?[item.region,'PDV '+item.id].filter(Boolean).join(' · '):'Região de teste')
    if(current)el(info,'small','Registro em andamento','blue')
    el(b,'span','›','chevron')
  }
}
function dashboard(){
  if(v)back(()=>navigate('route'))
  const heading=el(view,'div','','row')
  const copy=el(heading,'div')
  el(copy,'h1','Progresso da visita')
  el(copy,'small',v?.store||'Nenhuma loja selecionada','wide')
  if(v)el(heading,'small','Check-in realizado','pill')
  const used=v?industriesFor().filter(i=>v.industry===i||group(v,1,i).length):[]
  if(used.length){
    const info=el(view,'div','','card')
    el(info,'small','Empresas nesta visita')
    el(info,'h3',used.filter(i=>completed(v,i)).length+'/'+used.length+' fluxos concluídos')
    el(info,'p',used.join(', '))
  }
  const grid=el(view,'div','','grid')
  if(!v){
    const start=button(grid,'Selecionar Loja',()=>navigate('route'),'select','pin')
    start.lastChild.remove()
    const bottom=el(start,'div')
    el(bottom,'strong','Selecionar Loja')
    el(bottom,'small','Clique para ver as lojas disponíveis')
    return
  }
  for(let s=1;s<=5;s++){
    const done=s<5 && (v.step===5||(!v.industry&&used.length>0)||s<v.step)
    const count=s<4?group(v,s,v.industry||used.at(-1)).length:0
    const btn=button(grid,labels[s],()=>openStage(s),'card stage'+(done?' done':''))
    btn.disabled=!available(s)
    btn.replaceChildren()
    icon(el(btn,'span','','symbol s'+s),icons[s])
    if(done&&(s!==2||count))el(btn,'span','✓','tick')
    const bottom=el(btn,'div')
    el(bottom,'small',s===2?labels[s]+' (opcional)':labels[s])
    el(bottom,'strong',count?count+' fotos':s===2?'Opcional':done?'Concluído':'Pendente')
  }
}
function available(s){
  if(!v?.step)return false
  if(s===1&&v.step===1&&!v.industry)return industriesFor().some(i=>!completed(v,i))
  return s===v.step || (s===3 && v.step===2) || (s===5&&v.step===1&&!v.industry&&industriesFor().some(i=>completed(v,i)))
}
function openStage(s){
  if(busy||!$('camera').hidden||!available(s))return
  if(s!==v.step)return work(async()=>{await save({step:s});screen='step'})
  navigate('step')
}
function stage(){
  const s=v.step,i=v.industry,list=group(v)
  back(()=>navigate(s?'dashboard':'route'))
  if(!s){
    const top=el(view,'div','','center')
    el(top,'h2',titles[s])
    el(top,'small','Tire uma foto da frente da loja para iniciar')
    const area=el(view,'div','','facade')
    photos(area)
    button(area,'Confirmar e Iniciar',()=>advance({step:1})).disabled=!list.length
    return
  }
  const heading=el(view,'div','','row')
  el(heading,'h2',titles[s])
  if(s===1||s===3)el(heading,'small',list.length+'/30 Fotos')
  if(s===5){
    const area=el(view,'div','','card summary')
    const grid=el(area,'div','','grid')
    for(const [label,value] of [['Fotos Total',v.photos.length],['Empresas',industriesFor().filter(name=>completed(v,name)).length],['Loja',v.store]]){
      const item=el(grid,'div')
      el(item,'small',label)
      el(item,'strong',value)
    }
    el(area,'small','Foto de saída','center')
    photos(area)
    button(area,'Registro da Saída',()=>work(async()=>{
      await vault.finish(v)
      draft=v=null
      screen='route'
      message('Visita salva. O envio ao laboratório é automático.')
    })).disabled=!list.length
    return
  }
  const card=el(view,'div','','card')
  el(card,'small',i?'Indústria selecionada: '+i:'Selecione a indústria')
  const options=el(card,'div','','choices')
  for(const name of s===1?industriesFor():[i]){
    const done=completed(v,name)
    const b=button(options,name,()=>work(()=>save({industry:name})),name===i?'chosen':done?'complete':'')
    if(done)b.append(' ✓')
    b.disabled=!!done||name===i||!!list.length
  }
  if(s===1)el(card,'small','Cada indústria precisa concluir Antes, Depois e Trocas.')
  if(!i)return
  if(s===2){
    const label=el(card,'label',i,'row')
    const qty=el(label,'input')
    qty.id='quantity'
    qty.placeholder='Qtd'
    qty.inputMode='numeric'
    qty.maxLength=6
    qty.value=v.stock[i]||''
    photos(view,'Foto opcional do estoque de '+i+'.')
    button(view,'Salvar Registros de Estoque',()=>{
      if(!validQty(qty.value))return message('Informe a quantidade em números.')
      return advance({stock:{...v.stock,[i]:qty.value},step:3})
    })
  }else if(s===4){
    const box=el(view,'div','','card center')
    icon(el(box,'div','','symbol s4'),'swap')
    el(box,'h3','Houve trocas ou avarias ('+i+')?')
    const answers=el(box,'div','','choices')
    if(list.length)returnsChoice=true
    for(const answer of [true,false]){
      button(answers,answer?'Sim':'Não',()=>{returnsChoice=answer;render()},returnsChoice===answer?'chosen':'').disabled=!!list.length
    }
    if(returnsChoice)photos(view,'Fotos das trocas de '+i+'.')
    button(view,'Salvar e Continuar',()=>advance({returns:{...v.returns,[i]:returnsChoice},industry:null,step:1})).disabled=returnsChoice===null||returnsChoice&&!list.length
  }else{
    photos(view,'Registre a situação '+(s===1?'inicial':'final')+' de '+i+'.')
    button(view,'Validar e Salvar Registro',()=>advance({step:s+1}),'','spark').disabled=!list.length
  }
}
function leave(){
  if(busy||!$('camera').hidden)return
  if(sync.leaveVisit){
    queue.pause()
    void sync.leaveVisit(vault)
  }else navigate('exit')
}
function sidebar(){
  const rail=$('rail')
  rail.replaceChildren()
  const brand=el(rail,'div','','brand')
  icon(brand,'logo')
  el(el(brand,'strong','Criativa'),'small','Com. e Representações')
  const menu=el(rail,'div','','menu')
  button(menu,'Início',()=>{if(!busy&&$('camera').hidden){v=draft;navigate(draft&&!draft.step?'route':'dashboard')}},screen==='dashboard'?'active':'','home')
  button(menu,'Seleção de Loja',()=>navigate('route'),screen==='route'?'active':'','pin')
  for(const [idx,name] of ['Antes','Estoque','Depois','Trocas','Finalização'].entries()){
    const s=idx+1
    button(menu,name,()=>openStage(s),screen==='step'&&v?.step===s?'active':'',icons[s]).disabled=!available(s)
  }
  button(menu,'Sincronizar',()=>panel(false),'','cloud')
  button(rail,'Sair do teste',leave,'logout','exit')
}
function render(){
  generation++
  if(preview)URL.revokeObjectURL(preview)
  preview=null
  view.replaceChildren()
  view.className=screen
  $('title').textContent=screen==='route'?'Seleção de Unidade':screen==='dashboard'?'Processo da Visita':'Operação de Campo'
  document.body.classList.toggle('exited',screen==='exit')
  sidebar()
  if(screen==='dashboard')dashboard()
  else if(screen==='route')route()
  else if(screen==='step')stage()
  else{
    icon(el(view,'div','','mark big'),'logo')
    el(view,'h1','Criativa')
    button(view,'Entrar no teste',()=>{v=draft;navigate(draft&&!draft.step?'route':'dashboard')})
  }
  void status()
  window.scrollTo(0,0)
}
function requireDailyRoute(){
  const gate=document.createElement('section')
  gate.className='card'
  gate.hidden=true
  $('camera').before(gate)
  el(gate,'h2','Roteiro de hoje')
  const hint=el(gate,'p')
  hint.setAttribute('role','status')
  const retry=button(gate,'Atualizar roteiro',()=>dayGate.refresh())
  dayGate=sync.dailyRoute(vault,(text,loading)=>{
    view.hidden=true
    gate.hidden=false
    hint.textContent=text
    retry.disabled=loading
  },(list,date,name,failed)=>{
    if(name)document.querySelector('.identity small').textContent='Promotor · '+name
    if(failed)message('Exibindo o roteiro já confirmado hoje.')
    routeStores=list
    routeDate=date
    gate.hidden=true
    view.hidden=false
    // Keep in-progress inputs and captures intact, even across midnight.
    if(!draft&&v&&!busy&&$('camera').hidden){
      const item=list.find(s=>keyOf(s)===keyOf(v.assignment||v.store))
      if(!item){v=null;screen='route'}
      else{v.store=labelOf(item);v.assignment=item.id?item:undefined;v.routeDate=date}
    }
    if(!view.childElementCount||screen==='route'||!v)render()
  },sync.routeOptions?.(vault))
  for(const target of [view,$('rail')]){
    target.addEventListener('click',event=>{
      if(dayGate.current())return
      event.preventDefault()
      event.stopImmediatePropagation()
      void dayGate.refresh()
    },true)
  }
  void dayGate.refresh()
}
async function start(){
  if(location.hostname!=='127.0.0.1')throw new Error('Somente laboratório local')
  if(sync.startRoutes)return sync.startRoutes({view,el,icon,button,camera,message})
  if(sync.connectVisit){
    vault=await sync.connectVisit()
    if(!vault){
      view.textContent='Abra seu link individual de visitas de teste.'
      return
    }
    screen='route'
  }else vault=await openVault()
  draft=await vault.active()
  v=draft
  if(draft)screen='route'
  try{nativeFirst=localStorage.getItem('reserva-native')==='true'}catch{}
  queue=sync.schedule(vault,status)
  openCamera=camera($('camera'),{
    pause:()=>queue.pause(),
    resume:()=>{if(!busy)queue.resume()},
  },onPhoto,message,()=>{if(!busy)render()})
  $('settings').onclick=()=>panel(true)
  $('queue').onclick=()=>panel(false)
  $('leave').onclick=leave
  $('update').onclick=()=>{
    if(busy||!$('camera').hidden)return
    if(dayGate&&!dayGate.current())return dayGate.refresh()
    queue.resume()
    if(sync.connectVisit&&screen==='route')return dayGate.refresh(true)
    void status()
  }
  window.addEventListener('offline',status)
  window.addEventListener('online',status)
  if(sync.dailyRoute)requireDailyRoute()
  else render()
  if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.mjs').catch(()=>message('Mantenha a conexão para reabrir a reserva.'))
}
start().catch(()=>{
  view.textContent='Não foi possível abrir os registros locais. Reabra sem limpar os dados.'
})