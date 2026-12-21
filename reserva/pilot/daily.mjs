import {routeDay,stores as catalog} from './model.mjs'

// The Google pilot is scoped to a single invite. Keep only one daily snapshot.
// Never replace a visit, its files or the upload queue when renewing the route.
export function dailyRoute(vault,show,release){
  let snapshot,checking=false,timer,retry,attempts=0
  const valid=data=>data?.day===routeDay()&&Array.isArray(data.stores)&&
    data.stores.length<=catalog.length&&new Set(data.stores).size===data.stores.length&&
    data.stores.every(name=>catalog.includes(name))
  const current=()=>valid(snapshot)
  const scope='INVITE_HASH'
  function expire(){
    clearTimeout(timer)
    // Compute the transition in the operating time zone, even on devices abroad.
    const now=Date.now()
    let lo=now,hi=now+26*3600000
    while(hi-lo>500){
      const mid=Math.floor((lo+hi)/2)
      if(routeDay(mid)===snapshot.day)lo=mid
      else hi=mid
    }
    timer=setTimeout(refresh,Math.max(50,hi-Date.now()+20))
  }
  async function refresh(){
    if(checking||current())return
    checking=true
    clearTimeout(retry)
    show('Conferindo o roteiro de hoje…',true)
    const controller=new AbortController()
    const timeout=setTimeout(()=>controller.abort(),15000)
    try{
      let data=await vault.getRoute()
      if(data?.scope!==scope||!valid(data)){
        if(!navigator.onLine)throw Error('offline')
        const res=await fetch('/.netlify/functions/reserva',{method:'POST',cache:'no-store',
          redirect:'error',signal:controller.signal,headers:{'x-reserva':invite,'x-route':'today'}})
        if(res.status===403)return show('O convite de teste venceu. Seus registros foram preservados.',false)
        if(res.status!==200)throw Error('server')
        data=await res.json()
        if(!valid(data))throw Error('invalid')
        data={day:data.day,stores:data.stores,scope}
        await vault.setRoute(data)
      }
      if(!valid(data))throw Error('stale')
      snapshot=data
      attempts=0
      expire()
      release(data.stores,data.day)
    }catch{
      show(navigator.onLine?'Não foi possível confirmar o roteiro de hoje. Vamos tentar de novo.':
        'Conecte-se à internet para receber o roteiro de hoje. Depois você pode trabalhar sem internet.',false)
      if(navigator.onLine&&!document.hidden)retry=setTimeout(refresh,Math.min(60000,5000*2**Math.min(4,attempts++)))
    }finally{
      clearTimeout(timeout)
      checking=false
    }
  }
  window.addEventListener('online',refresh)
  window.addEventListener('pageshow',refresh)
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)void refresh()})
  return {current,refresh}
}
