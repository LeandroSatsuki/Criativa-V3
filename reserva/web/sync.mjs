// A single small request per turn. ID and body remain stable on a lost reply.
export async function sendOne(vault,v,signal){
  const p=v.photos[v.sent]
  const {id,store,start,end,photos,stock,returns}=v
  const body=p ? await vault.photo(v,p) : JSON.stringify({id,store,start,end,photos,stock,returns})
  if(!body)throw new Error('Foto indisponível')
  const response=await fetch('/lab/'+id+'/'+(p?.id||'finish'),{method:'PUT',body,signal,redirect:'error'})
  if(!response.ok)throw new Error('Envio sem confirmação')
  return vault.acknowledge(v,await response.json())
}

export function schedule(vault,notify){
  let timer,active=false,paused=false,controller
  function wake(delay=100){
    clearTimeout(timer)
    if(!paused&&!document.hidden)timer=setTimeout(run,delay)
  }
  async function run(){
    if(active||paused||document.hidden)return
    active=true
    let delay=30000
    try{
      const visit=navigator.onLine && await vault.next(Date.now())
      if(paused||document.hidden)return
      if(!visit){
        if(await vault.prune())delay=1000
        return
      }
      controller=new AbortController()
      const timeout=setTimeout(()=>controller.abort(),15000)
      try{
        const updated=await sendOne(vault,visit,controller.signal)
        if(updated.state==='confirmed')notify('Visita recebida no laboratório.')
      }catch{
        if(!paused&&!document.hidden&&navigator.onLine){
          await vault.defer(visit)
          notify('Envio pendente. Vamos tentar novamente.')
        }
      }finally{clearTimeout(timeout);controller=null}
      delay=300
    }catch{notify('Envio adiado. Confira a reserva.')}
    finally{active=false;wake(delay)}
  }
  window.addEventListener('online',()=>wake())
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)controller?.abort()
    else wake()
  })
  wake()
  return {pause(){paused=true;clearTimeout(timer);controller?.abort()},resume(){paused=false;wake(700)}}
}