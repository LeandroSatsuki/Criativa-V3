let invite=''
const until=ROUTE_UNTIL
export async function startRoutes({view,el,icon,button,camera,message}){
  const $=id=>document.getElementById(id)
  const access='reserva-read-access',cache='reserva-read-day'
  const owner=document.querySelector('.identity small')
  const offline=$('offline')
  const panel=$('camera')
  const clear=()=>{localStorage.removeItem(cache);localStorage.removeItem(access)}
  const reset=()=>location.replace('/')
  const title=$('title')
  title.textContent='Operação de campo'
  $('queue').hidden=$('settings').hidden=true
  document.querySelector('footer').hidden=true
  const brand=el($('rail'),'div','','brand')
  icon(brand,'logo')
  el(brand,'strong','Criativa')
  const menu=el($('rail'),'div','','menu')
  el(menu,'strong','Consulta de roteiro')
  view.className='route'
  if(location.hash){
    const raw=location.hash.slice(1)
    history.replaceState(null,'','/')
    if(!/^r\.[a-f0-9]{64}$/.test(raw))return stop()
    if(localStorage.getItem(access)!==raw){clear();localStorage.setItem(access,raw)}
  }
  invite=localStorage.getItem(access)
  function stop(){
    view.textContent='Abra seu convite individual para consultar o roteiro.'
    owner.textContent='Reserva'
    offline.textContent=''
    $('update').hidden=true
    $('leave').hidden=true
  }
  if(!invite||Date.now()>=until){clear();return stop()}
  const scope=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(invite))),b=>b.toString(16).padStart(2,'0')).join('')
  const same=()=>invite===localStorage.getItem(access)
  const exit=()=>{if(same())clear();reset()}
  $('leave').onclick=exit
  button($('rail'),'Sair da consulta',exit,'logout','exit')
  window.addEventListener('hashchange',()=>location.reload())
  window.addEventListener('storage',e=>{if((e.key===access||!e.key)&&!same())reset()})
  window.addEventListener('pageshow',()=>{if(!same())reset()})
  const vault={
    getRoute:()=>{try{return JSON.parse(localStorage.getItem(cache))}catch{return null}},
    setRoute:data=>{if(!same())throw Error('profile');localStorage.setItem(cache,JSON.stringify(data))}
  }
  const validate=d=>typeof d.name==='string'&&!!d.name&&Array.isArray(d.stores)&&d.stores.length<1000&&
    d.stores.every(s=>!!s&&typeof s.name==='string'&&s.name&&typeof s.region==='string'&&typeof s.id==='string'&&s.id)
  $('shoot').hidden=true
  $('close').textContent='Fechar câmera'
  const open=camera(panel,{pause(){},resume(){message('')}},()=>{},message)
  let permissionState
  const hide=()=>{
    if(permissionState)permissionState.onchange=null
    if(!panel.hidden)$('close').click()
    view.replaceChildren()
    owner.textContent='Reserva'
    message('')
  }
  function loading(text,pending){
    hide()
    const block=el(view,'div','','card center')
    el(block,'h2','Roteiro de hoje')
    el(block,'p',text).setAttribute('role','status')
    button(block,'Atualizar roteiro',()=>gate.refresh()).disabled=pending
  }
  function show(stores,day,name,failed){
    if(!same())return reset()
    hide()
    owner.textContent='Promotor · '+name
    const heading=el(view,'div','','center')
    icon(el(heading,'div','','mark big'),'logo')
    el(heading,'h1','Minha Rota')
    el(heading,'small',day.split('-').reverse().join('/')+' · '+stores.length+(stores.length===1?' loja':' lojas'),'wide')
    const list=el(view,'div','','stores')
    if(!stores.length)el(list,'p','Nenhuma loja no roteiro de hoje.','card')
    for(const store of stores){
      const card=el(list,'article','','card store row')
      icon(el(card,'span','','location'),'pin')
      const info=el(card,'strong',store.name)
      el(info,'small',[store.region,'PDV '+store.id].filter(Boolean).join(' · '))
    }
    if(failed)message('Sem atualização. Exibindo o roteiro já confirmado hoje.')
    const box=el(view,'div','','card center')
    el(box,'h3','Câmera leve')
    const hint=el(box,'p','Você pode conferir a imagem sem gravar fotos.')
    const test=button(box,'Testar câmera',()=>{if(gate.current()&&same())void open();else void gate.refresh()},'','photo')
    navigator.permissions?.query({name:'camera'}).then(permission=>{
      if(!test.isConnected)return
      permissionState=permission
      function update(){
        test.disabled=permission.state==='denied'
        hint.textContent=permission.state==='prompt'?'Quando o Chrome perguntar, escolha “Permitir ao acessar o site”.':
          test.disabled?'Câmera bloqueada. No Chrome, abra as permissões deste site e permita a câmera.':
          'Câmera autorizada. A imagem do teste não será salva.'
      }
      update()
      permission.onchange=update
    }).catch(()=>{})
  }
  const gate=dailyRoute(vault,loading,show,{scope,validate,until,path:'/.netlify/functions/roteiro',
    revoke:()=>{if(same())clear()}})
  $('update').onclick=()=>{if(panel.hidden)void gate.refresh(true)}
  void gate.refresh()
  if('serviceWorker' in navigator){
    const ready=()=>{if(navigator.serviceWorker.controller)offline.textContent='Após confirmar o roteiro, consulte sem internet até o fim do dia.'}
    navigator.serviceWorker.addEventListener('controllerchange',ready)
    ready()
    navigator.serviceWorker.register('/sw.mjs').then(ready).catch(()=>{offline.textContent='Mantenha a conexão para reabrir.'})
  }else offline.textContent='Mantenha a conexão para reabrir.'
}
