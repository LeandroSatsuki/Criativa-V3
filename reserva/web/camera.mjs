import {MAX} from './model.mjs'
export async function capture(source,store){
  let frame,bitmap
  try{
    if(source instanceof Blob){
      if(source.size>16*1024*1024||typeof createImageBitmap!=='function')
        throw new Error('Use a câmera integrada ou uma imagem menor.')
      bitmap=await createImageBitmap(source,{resizeWidth:832,resizeQuality:'medium'})
      source=bitmap
    }
    const w=source.videoWidth||source.width,h=source.videoHeight||source.height
    if(!w||!h)throw new Error('Aguarde a imagem aparecer.')
    const scale=Math.min(1,832/Math.max(w,h))
    frame=document.createElement('canvas')
    frame.width=Math.max(1,Math.round(w*scale))
    frame.height=Math.max(1,Math.round(h*scale))
    const ctx=frame.getContext('2d',{alpha:false})
    if(!ctx)throw new Error('Câmera indisponível.')
    ctx.drawImage(source,0,0,frame.width,frame.height)
    bitmap?.close()
    bitmap=null
    const font=Math.max(12,Math.round(frame.width*.032))
    ctx.font='bold '+font+'px sans-serif'
    ctx.fillStyle='#0e1928bd'
    ctx.fillRect(0,frame.height-font*3,frame.width,font*3)
    ctx.fillStyle='white'
    ctx.fillText(store+' · TESTE',10,frame.height-font*1.65,frame.width-20)
    ctx.fillText(new Date().toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'}),10,frame.height-font*.4,frame.width-20)
    for(const q of [.78,.6,.45]){
      const blob=await new Promise(resolve=>frame.toBlob(resolve,'image/jpeg',q))
      if(blob?.size && blob.size<=MAX){
        const digest=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer())
        const hash=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')
        return {blob,hash}
      }
    }
    throw new Error('Foto muito grande. Tente enquadrar novamente.')
  }finally{
    bitmap?.close()
    if(frame)frame.width=frame.height=1
  }
}

export function camera(panel,queue,onPhoto,message){
  const video=panel.querySelector('video'),shoot=panel.querySelector('#shoot')
  let token=0,timer
  function close(resume=true){
    token++
    clearTimeout(timer)
    video.onplaying=video.onerror=null
    video.srcObject?.getTracks().forEach(t=>{t.onended=null;t.stop()})
    if(video.srcObject)video.srcObject=null
    if(resume && !panel.hidden)queue.resume()
    panel.hidden=true
    shoot.disabled=true
  }
  panel.querySelector('#close').onclick=()=>{close();message('')}
  window.addEventListener('pagehide',close)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)close()})
  shoot.onclick=()=>{
    if(video.readyState<2)return
    // Drawing the frame happens synchronously, before release of the stream.
    void onPhoto(video)
    close(false)
  }
  return async function open(){
    close()
    queue.pause()
    const current=token
    panel.hidden=false
    message('Abrindo câmera…')
    function failed(denied=false){
      if(token!==current)return
      close()
      message(denied?'Permita a câmera no navegador ou use a do aparelho.':'Use a câmera do aparelho abaixo.')
    }
    timer=setTimeout(failed,12000)
    try{
      const stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{
        facingMode:{ideal:'environment'},width:{ideal:832,max:1280},height:{ideal:624,max:1280},
        frameRate:{ideal:12,max:15}
      }})
      if(token!==current){stream.getTracks().forEach(t=>t.stop());return}
      video.srcObject=stream
      stream.getVideoTracks()[0].onended=()=>failed()
      video.onerror=()=>{if(video.error)failed()}
      video.onplaying=()=>{
        if(token!==current)return
        clearTimeout(timer)
        message('')
        shoot.disabled=false
      }
      await video.play()
    }catch(error){failed(error.name==='NotAllowedError')}
  }
}