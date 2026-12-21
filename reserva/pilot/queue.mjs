
// One transfer per origin, including the service worker. Never hold a
// database transaction open while waiting for the network.
const tag='reserva-pending'
const lock='reserva-google-transfer'
const success='Google confirmou as fotos e o registro na planilha de teste.'
const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))
const progress=v=>v.store+' · '+v.sent+'/'+v.photos.length+' fotos confirmadas'+
  (v.sent===v.photos.length?' · Registrando na planilha…':'')

async function turn(vault,notify,signal,canStart){
  const transfer=async()=>{
    if(!canStart()||signal.aborted)return null
    const visit=await vault.next(Number.MAX_SAFE_INTEGER)
    if(!visit)return null
    if(!canStart()||signal.aborted)return null
    if(visit.due>Date.now())return Math.max(100,visit.due-Date.now())
    notify(progress(visit))
    try{
      const next=await sendOne(vault,visit,signal)
      notify(next.state==='confirmed'?success:progress(next))
    }catch(error){
      if(navigator.onLine&&!signal.aborted){
        await vault.defer(visit)
        notify(error.status===403?'Convite inválido ou vencido. Visita preservada.':
          error.status?'Google não confirmou o envio. Visita preservada.':
          'Aguardando o Google. A próxima tentativa será automática.')
      }else if(signal.reason==='timeout'&&navigator.onLine){
        await vault.defer(visit)
        notify('O Google demorou a responder. Nova tentativa automática.')
      }
    }
    // Re-evaluate the earliest due date, including other pending visits.
    return 300
  }
  if(!navigator.locks)return transfer()
  return navigator.locks.request(lock,{ifAvailable:true},held=>held?transfer():1200)
}

async function boundedTurn(vault,notify,controller,canStart){
  const timer=setTimeout(()=>controller.abort('timeout'),35000)
  try{return await turn(vault,notify,controller.signal,canStart)}
  finally{clearTimeout(timer)}
}

export function schedule(vault,notify){
  let paused=false,active=false,timer,controller,pending=false,requested=false
  const ready=()=>navigator.onLine&&!paused&&!document.hidden
  async function background(){
    if(!navigator.serviceWorker?.controller||!navigator.locks)return
    try{
      const registration=await navigator.serviceWorker.ready
      await registration.sync?.register(tag)
    }catch{/* Page resume remains available when background scheduling is disabled. */}
  }
  function wake(delay=100){
    clearTimeout(timer)
    if(active){requested=true;return}
    if(!paused&&!document.hidden)timer=setTimeout(run,delay)
  }
  async function run(){
    if(active||paused||document.hidden)return
    active=true
    requested=false
    let delay=30000
    try{
      pending=!!await vault.pending()
      if(!pending){
        if(await vault.prune())delay=1000
        return
      }
      if(!ready()){
        if(!navigator.onLine)notify('Sem conexão. Envio automático ao reconectar.')
        void background()
        return
      }
      controller=new AbortController()
      const next=await boundedTurn(vault,notify,controller,ready)
      if(next!==null)delay=Math.min(30000,next)
      else pending=false
    }catch{notify('Envio adiado. As fotos permanecem salvas.')}
    finally{
      active=false
      controller=null
      wake(requested?100:delay)
    }
  }
  function hidden(){
    clearTimeout(timer)
    // Let the current request finish. The worker can pick up from its receipt.
    if(pending)void background()
  }
  function resume(){
    if(document.hidden)return
    void notify()
    wake()
  }
  window.addEventListener('online',resume)
  window.addEventListener('pageshow',resume)
  window.addEventListener('focus',resume)
  window.addEventListener('pagehide',hidden)
  document.addEventListener('visibilitychange',()=>document.hidden?hidden():resume())
  navigator.serviceWorker?.addEventListener('message',e=>{
    if(e.data?.tag===tag)void notify(e.data.text)
  })
  wake()
  return {
    pause(){paused=true;clearTimeout(timer);controller?.abort('capture')},
    resume(){paused=false;wake(400)},
    queued(){pending=true;void background()}
  }
}

export async function runBackground(vault,clients){
  if(!navigator.locks||!await authorized(vault))return
  const visible=async()=> (await clients.matchAll({type:'window',includeUncontrolled:true}))
    .some(client=>client.visibilityState==='visible')
  const notify=text=>void clients.matchAll({type:'window'}).then(pages=>{
    for(const page of pages)page.postMessage({tag,text})
  })
  const deadline=Date.now()+90000
  while(Date.now()<deadline){
    if(await visible())return
    if(!navigator.onLine)throw Error('Sem rede')
    const delay=await boundedTurn(vault,notify,new AbortController(),()=>navigator.onLine)
    if(delay===null)return
    if(delay>8000)break
    await wait(delay)
  }
  if(await vault.pending())throw Error('Continuar quando o navegador permitir')
}