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

export function camera(panel,queue,onPhoto,message,onClose=()=>{}){
  const video=panel.querySelector('video'),shoot=panel.querySelector('#shoot')
  const closeButton=panel.querySelector('#close')
  const captureStatus=panel.querySelector('#captureStatus')
  let token=0,timer,remaining,saved=0
  function close(resume=true){
    const wasOpen=!panel.hidden
    token++
    clearTimeout(timer)
    video.onplaying=video.onerror=null
    video.srcObject?.getTracks().forEach(t=>{t.onended=null;t.stop()})
    if(video.srcObject)video.srcObject=null
    if(resume && !panel.hidden)queue.resume()
    panel.hidden=true
    shoot.disabled=true
    if(wasOpen&&saved)onClose()
    saved=0
  }
  closeButton.onclick=()=>{close();message('')}
  window.addEventListener('pagehide',close)
  document.addEventListener('visibilitychange',()=>{if(document.hidden)close()})
  shoot.onclick=async()=>{
    if(shoot.disabled||video.readyState<2)return
    shoot.disabled=true
    const activeToken=token
    if(!remaining){
      // Draw the single frame before releasing the stream.
      void onPhoto(video)
      close(false)
      return
    }
    captureStatus.textContent='Salvando foto…'
    const stored=await onPhoto(video)
    if(token!==activeToken)return
    if(stored){
      saved++
      if(!remaining()){
        close()
        message('Limite de 30 fotos atingido nesta etapa.')
        return
      }
    }
    captureStatus.textContent=stored
      ? (saved===1?'1 foto salva':saved+' fotos salvas')
      : 'A foto não foi salva. Tente novamente.'
    shoot.disabled=false
  }
  return async function open(remainingPhotos){
    close()
    queue.pause()
    const current=token
    remaining=typeof remainingPhotos==='function'?remainingPhotos:null
    closeButton.textContent=remaining?'Concluir fotos':'Cancelar'
    if(captureStatus)captureStatus.textContent=''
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
        if(!captureStatus?.textContent)shoot.disabled=false
      }
      await video.play()
    }catch(error){failed(error.name==='NotAllowedError')}
  }
}