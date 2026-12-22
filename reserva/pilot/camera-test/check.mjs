const $=id=>document.getElementById(id)
const video=document.querySelector('video')
const action=$('action')
const key=location.hash.slice(1)||sessionStorage.getItem('camera-check')
if(location.hash){
  sessionStorage.setItem('camera-check',key)
  history.replaceState(null,'',location.pathname)
}
window.addEventListener('hashchange',()=>location.reload())

function screen(title,help,label,fn,state=''){
  document.body.dataset.state=state
  $('title').textContent=title
  $('help').textContent=help
  action.hidden=!label
  action.textContent=label||''
  action.disabled=false
  action.onclick=fn||null
}
async function request(data){
  const abort=new AbortController()
  const timer=setTimeout(()=>abort.abort(),8000)
  try{
    const response=await fetch('/.netlify/functions/camera-check',{
      method:'POST',headers:{'x-camera-key':key},redirect:'error',cache:'no-store',
      signal:abort.signal,body:data?JSON.stringify(data):undefined,keepalive:true})
    if(!response.ok)throw Error(response.status)
    return await response.json()
  }finally{clearTimeout(timer)}
}

let pending=Promise.resolve(),attempt
function report(event){
  pending=pending.then(()=>request(event)).then(()=>{
    if(event.result!=='started')$('status').textContent='Resultado enviado à equipe.'
  }).catch(()=>{
    if(event.result==='started')return
    $('status').textContent='Sem confirmação. Conecte-se e envie o resultado.'
    action.hidden=false
    action.textContent='Enviar resultado'
    action.onclick=()=>{action.disabled=true;report(event)}
  })
}
const permission=async()=>{
  try{
    const info=await Promise.race([navigator.permissions.query({name:'camera'}),new Promise(r=>setTimeout(r,500))])
    return info?.state||'unknown'
  }catch{return 'unknown'}
}
let initial='unknown'
function stop(stream){stream?.getTracks().forEach(track=>track.stop())}
async function finish(a,result){
  if(attempt!==a||a.done)return
  a.done=true
  clearTimeout(a.timer)
  video.onerror=video.onplaying=null
  stop(video.srcObject)
  video.srcObject=null
  video.hidden=true
  $('icon').hidden=false
  const after=await permission()
  if(after==='denied'&&result!=='image')result='blocked'
  report({before:a.before,after,result})
  attempt=null
  initial=after
  $('status').textContent='Enviando resultado…'
  if(result==='image'){
    screen('Câmera funcionando','A imagem apareceu. Você já pode fechar esta página.',null,null,'ok')
    return
  }
  const help={
    blocked:'No Chrome, toque no símbolo ao lado do endereço. Em Permissões, ative a Câmera. Depois volte aqui.',
    no_access:'Abra o link no Chrome. Quando ele perguntar, toque em “Permitir ao acessar o site”.',
    unavailable:'Abra este link no Google Chrome para fazer o teste.',
    busy:'Feche outros aplicativos que usam a câmera e tente de novo.',
    timeout:'A câmera demorou a abrir. Tente de novo.',
    interrupted:'O teste foi interrompido. Mantenha esta tela aberta até aparecer a imagem.',
    failed:'A câmera não mostrou imagem. Feche outros aplicativos e tente de novo.'
  }
  screen(result==='blocked'?'Câmera bloqueada':'Vamos tentar de novo',help[result],'Testar novamente',start,'warn')
}
function start(){
  if(attempt)return
  const a=attempt={before:initial}
  $('status').textContent=''
  screen('Abrindo a câmera','Se aparecer uma pergunta, escolha “Permitir ao acessar o site”.')
  report({before:a.before,after:a.before,result:'started'})
  a.timer=setTimeout(()=>finish(a,'timeout'),30000)
  if(!navigator.mediaDevices?.getUserMedia)return void finish(a,'unavailable')
  const constraints={audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:832,max:1280},height:{ideal:624,max:1280},frameRate:{ideal:12,max:15}}}
  navigator.mediaDevices.getUserMedia(constraints).then(async stream=>{
    if(a.done||a!==attempt){stop(stream);return}
    video.hidden=false
    $('icon').hidden=true
    video.onerror=()=>finish(a,'failed')
    stream.getVideoTracks()[0].onended=()=>finish(a,'interrupted')
    video.onplaying=()=>{
      const frame=()=>{
        if(a.done||a!==attempt||!video.videoWidth||!video.videoHeight||video.readyState<2)return
        setTimeout(()=>finish(a,'image'),800)
      }
      if(video.requestVideoFrameCallback)video.requestVideoFrameCallback(frame)
      else frame()
    }
    video.srcObject=stream
    await video.play()
  }).catch(error=>finish(a,({NotAllowedError:'no_access',NotReadableError:'busy',NotFoundError:'unavailable'})[error.name]||'failed'))
}
function hide(){if(attempt)void finish(attempt,'interrupted')}
window.addEventListener('pagehide',hide)
document.addEventListener('visibilitychange',()=>{if(document.hidden)hide()})
const permissionName={denied:'Bloqueada',granted:'Autorizada',prompt:'Aguardando escolha',unknown:'Não informada'}
const resultName={started:'Teste iniciado, sem resultado final',image:'Câmera funcionando',blocked:'Câmera bloqueada',no_access:'Acesso não concedido',unavailable:'Câmera indisponível',busy:'Câmera ocupada ou indisponível',timeout:'Tempo de espera esgotado',interrupted:'Teste interrompido',failed:'Falha ao exibir imagem'}
async function refresh(){
  action.disabled=true
  $('status').textContent='Consultando…'
  try{
    const {last}=await request()
    if(!last)screen('Aguardando teste','Ainda não recebemos uma tentativa deste link.','Atualizar',refresh)
    else{
      const info=['Antes do teste · '+permissionName[last.before],'Após a tentativa · '+permissionName[last.after],
        'Imagem exibida · '+(last.result==='image'?'Sim':'Sem confirmação'),
        'Horário de Brasília · '+new Date(last.at).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'})]
      if(last.before==='prompt'&&last.after==='granted')info.push('A permissão passou a autorizada durante o teste.')
      if(last.before==='denied')info.push('O navegador já indicava bloqueio antes da tentativa.')
      screen(resultName[last.result],info.join('\n'),'Atualizar',refresh,last.result==='image'?'ok':'warn')
    }
    $('status').textContent='Último resultado recebido deste link.'
  }catch{screen('Consulta indisponível','Confira a conexão e a validade do link.','Atualizar',refresh,'warn');$('status').textContent=''}
}
if(/^p\.[a-f0-9]{48}$/.test(key)){
  $('privacy').textContent='Painel privado. A permissão indicada vale para o navegador usado no teste. O Chrome não informa aqui se ela foi concedida apenas desta vez.'
  void refresh()
}else if(/^t\.[a-f0-9]{48}$/.test(key)){
  initial=await permission()
  screen('Teste da câmera','Toque no botão abaixo. Se o Chrome perguntar, escolha ','Testar câmera',start)
  const strong=document.createElement('strong')
  strong.textContent='“Permitir ao acessar o site”.'
  $('help').append(strong)
}else screen('Abra seu link de teste','Use o link completo recebido pelo WhatsApp.')
