import {readFile} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const {chromium}=await import(pathToFileURL(process.argv[2]).href)
const {qa}=JSON.parse(await readFile(process.env.RESERVA_CAMERA_TEST,'utf8'))
const origin='https://roteiros--criativa-reserva-7m42.netlify.app'
const browser=await chromium.launch({channel:'chrome'})
try{
 const ctx=await browser.newContext({viewport:{width:360,height:720},isMobile:true})
 const errors=[]
 const posts=[]
 await ctx.route('**/*',route=>{
   const req=route.request()
   if(new URL(req.url()).origin!==origin)return route.abort()
   if(req.method()==='POST')posts.push([req.url(),req.postData()?.length||0])
   return route.continue()
 })
 const open=async (key,mode)=>{
   const page=await ctx.newPage()
   page.setDefaultTimeout(15000)
   page.on('pageerror',e=>errors.push(e.name))
   await page.addInitScript(({key,mode,origin})=>{
     if(location.origin!==origin)return
     location.hash=key
     window.calls=0
     let state=mode==='blocked'?'denied':'prompt'
     navigator.permissions.query=async()=>({state})
     navigator.mediaDevices.getUserMedia=async opt=>{
       window.calls++
       if(opt.audio!==false)throw Error('audio')
       if(mode==='blocked'||mode==='refuse'){state='denied';throw new DOMException('','NotAllowedError')}
       state='granted'
       if(mode==='busy')throw new DOMException('','NotReadableError')
       const c=document.createElement('canvas')
       const stream=c.captureStream(10)
       window.stream=stream
       const timer=setInterval(()=>{
         if(!stream.active)return clearInterval(timer)
         c.getContext('2d').fillRect(1,1,100,100)
       },90)
       return stream
     }
   },{key,mode,origin})
   await page.goto(origin+'/camera/')
   return page
 }
 const dashboard=await open(qa.read,'admin')
 await dashboard.locator('button').waitFor()
 if(await dashboard.locator('h1').innerText()==='Consulta indisponível')throw Error('panel unavailable')
 for(const [mode,title,detail] of [
   ['blocked','Câmera bloqueada','já indicava bloqueio'],
   ['refuse','Câmera bloqueada','Antes do teste · Aguardando escolha'],
   ['busy','Câmera ocupada ou indisponível','Após a tentativa · Autorizada'],
   ['ok','Câmera funcionando','passou a autorizada']]){
   const page=await open(qa.send,mode)
   assert.equal(await page.evaluate(()=>window.calls),0)
   await page.getByText('Testar câmera',{exact:true}).click()
   await page.getByText('Resultado enviado à equipe.',{exact:true}).waitFor()
   assert(await page.evaluate(()=>window.calls===1&&!window.stream?.active&&!document.querySelector('video').srcObject))
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false)
   await dashboard.getByText('Atualizar',{exact:true}).click()
   await dashboard.waitForFunction(()=>!document.querySelector('button').disabled)
   assert.equal(await dashboard.locator('h1').innerText(),title)
   assert((await dashboard.locator('#help').innerText()).includes(detail))
   console.log('PASS',mode)
   await page.close()
 }
 assert(posts.every(([path,size])=>path===origin+'/.netlify/functions/camera-check'&&size<128))
 assert.deepEqual(errors,[])
 console.log('PASS isolated reports, no media transferred, stream released')
}finally{await browser.close()}