import {laboratory} from './server.mjs'
import {mkdtemp,rm,readdir,readFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
const {chromium}=process.argv[2]?await import(pathToFileURL(process.argv[2]).href):await import('playwright')
const dir=await mkdtemp(join(tmpdir(),'reserva-'))
const server=laboratory(dir)
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
const mobile=process.env.RESERVA_PREVIEW
const visits=!!process.env.RESERVA_VISITS_TEST
if(visits)assert(mobile==='https://roteiros--criativa-reserva-7m42.netlify.app'&&process.env.RESERVA_GOOGLE_TEST)
else if(mobile)assert(/^https:\/\/[a-f0-9]{24}--criativa-reserva-7m42[.]netlify[.]app$/.test(mobile))
const google=process.env.RESERVA_GOOGLE_TEST
if(google)assert(mobile&&!process.env.CHROME_FAKE_DEVICE)
const origin=mobile||'http://127.0.0.1:'+server.address().port
let browser
try{
  browser=await chromium.launch({channel:'chrome',args:['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']})
  const context=await browser.newContext({viewport:{width:360,height:660},isMobile:!!mobile,hasTouch:!!mobile})
  const writes=[]
  context.on('request',r=>{if(r.method()!=='GET')writes.push(r.method())})
  await context.grantPermissions(['camera'],{origin})
  if(!process.env.CHROME_FAKE_DEVICE)await context.addInitScript(()=>{
    // Deterministic frames, with no physical camera access.
    navigator.mediaDevices.getUserMedia=async()=>{
      const canvas=document.createElement('canvas')
      canvas.width=832;canvas.height=624
      const ctx=canvas.getContext('2d')
      const stream=canvas.captureStream(12)
      const timer=setInterval(()=>{
        if(!stream.active){clearInterval(timer);return}
        ctx.fillStyle='#164fd0';ctx.fillRect(0,0,832,624)
        ctx.fillStyle='white';ctx.fillText(String(Date.now()),20,40)
      },80)
      return stream
    }
  })
  await context.addInitScript(()=>{
    if(!navigator.mediaDevices)return
    const get=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices)
    navigator.mediaDevices.getUserMedia=async c=>{
      try{return await get(c)}catch(e){console.error(e.name+' '+e.message+' '+e.constraint);throw e}
    }
  })
  const errors=[]
  const page=await context.newPage()
  page.setDefaultTimeout(15000)
  page.on('pageerror',error=>errors.push(error.message))
  page.on('console',msg=>{if(msg.type()==='error')console.log(msg.location().url.split('/').slice(0,3).join('/'),msg.text().slice(0,150))})
  let injected=false
  await context.route('**/*',route=>{
    if(new URL(route.request().url()).origin!==origin)return route.abort()
    if(google&&!injected&&route.request().headers()['x-photo']){
      injected=true
      return route.fulfill({status:502,body:'{}'})
    }
    return route.continue()
  })
  const click=name=>page.getByRole('button',{name,exact:true}).click()
  const wait=name=>page.getByText(name,{exact:true}).first().waitFor()
  const snap=async(count=1)=>{
    await page.getByRole('button',{name:/^(Abrir câmera|Adicionar foto)$/}).click()
    await page.waitForFunction(()=>!document.querySelector('#shoot').disabled||document.querySelector('#camera').hidden)
    if(await page.locator('#camera').isHidden())throw Error(await page.locator('#message').innerText())
    const batch=page.getByRole('button',{name:'Concluir fotos',exact:true})
    if(await batch.isVisible()){
      const stream=await page.evaluateHandle(()=>document.querySelector('video').srcObject)
      for(let index=1;index<=count;index++){
        await click('Tirar foto')
        await wait(index===1?'1 foto salva':index+' fotos salvas')
        assert(await page.evaluate(s=>document.querySelector('video').srcObject===s&&s.active,stream))
      }
      await batch.click()
      assert.equal(await page.evaluate(s=>s.active,stream),false)
      await stream.dispose()
    }else{
      assert.equal(count,1)
      await click('Tirar foto')
      await wait('Foto salva neste aparelho.')
    }
    await page.waitForFunction(()=>!document.querySelector('fieldset').disabled)
    assert.equal(await page.evaluate(()=>!!document.querySelector('video').srcObject),false)
  }
  await page.addInitScript(()=>{
    const play=HTMLVideoElement.prototype.play
    HTMLVideoElement.prototype.play=async function(){
      try{return await play.call(this)}catch(e){console.error(e.name,e.message);throw e}
    }
    document.addEventListener('error',e=>{if(e.target.tagName==='VIDEO')console.error(e.target.error?.message)},true)
  })
  let pilot
  if(google){
    pilot=JSON.parse(await readFile(google,'utf8'))
    const {invite}=JSON.parse(await readFile(google,'utf8'))
    await page.addInitScript(({invite,origin})=>{
      if(location.origin===origin&&!location.hash&&!navigator.serviceWorker.controller)location.hash=invite
    },{invite,origin})
    page.on('response',r=>{if(r.url().startsWith(origin+'/.netlify/functions/'))console.log('pilot',r.status())})
  }
  await page.goto(origin+(visits?'/visitas/':''))
  if(visits)await wait('Minha Rota')
  else{await wait('Progresso da visita');await click('Selecionar Loja')}
  await page.waitForFunction(()=>navigator.serviceWorker.controller!==null)
  if(mobile)await wait(google?'Acesso offline após confirmar o roteiro de hoje':'Pronto para uso offline')
  const select=()=>visits?page.locator('button.store').first().click():click('Mercado Central')
  await select()
  await click('Voltar')
  await select()
  await snap()
  await click('Confirmar e Iniciar')
  await click('1. Antes')
  if(visits)await page.locator('.choices button').first().click()
  else await click('Alimentos')
  if(mobile&&!visits){await snap();await snap()}
  else await snap(2)
  await click('Anteriores')
  await wait('1/2')
  assert.equal(await page.locator('#view img').count(),1)
  await click('Recentes')
  await wait('2/2')
  await click('Validar e Salvar Registro')
  if(!mobile||visits)assert(await page.getByRole('button',{name:'3. Depois',exact:true}).isEnabled())
  await click('2. Estoque')
  await page.locator('#quantity').fill('12')
  await snap()
  assert.equal(await page.locator('#quantity').inputValue(),'12')
  await click('Salvar Registros de Estoque')
  await wait('Progresso da visita') // Only a committed step can survive a reload.
  if(visits){
    const switchTo=async token=>{
      await page.evaluate(key=>{location.hash=key},token)
      await page.waitForEvent('load')
      await wait('Minha Rota')
    }
    const second=Object.values(pilot.tokens).find(t=>t!==pilot.invite)
    await switchTo(second)
    assert.equal(await page.getByText('Registro em andamento').count(),0)
    await switchTo(pilot.invite)
    await wait('Registro em andamento')
    console.log('PASS profile change and original draft')
  }
  await context.setOffline(true)
  await page.reload()
  if(visits)await page.getByRole('button',{name:/Retomar visita/}).click()
  else await click('Mercado Central · Retomar visita')
  await wait('Fotos de Depois')
  await snap()
  await click('Validar e Salvar Registro')
  await click('4. Trocas')
  if(google){await click('Sim');await snap()}
  else await click('Não')
  await click('Salvar e Continuar')
  await click('5. Finalização da Visita')
  await snap()
  await click('Registro da Saída')
  await wait('1 envio pendente')
  assert.deepEqual(await readdir(dir),[])
  if(google){
    const id=visits?await page.evaluate(async()=>{
      const db=await (await import('/visitas/sync.mjs')).connectVisit()
      const v=await db.next(Date.now())
      db.close()
      return v.id
    }):await page.evaluate(async()=>{const {openVault}=await import('/storage.mjs');return (await (await openVault()).next(Date.now())).id})
    console.log('pilot visit',id)
  }
  await context.setOffline(false)
  if(google){
    await page.getByText('Google confirmou as fotos e o registro na planilha de teste.',{exact:true}).waitFor({timeout:visits?360000:210000})
    assert(injected)
    assert(writes.length>=10&&writes.every(x=>x==='POST'))
    console.log('PASS mobile Google, 7 captures including Trocas, offline reload, receipt')
  }else if(mobile){
    await wait('Simulação concluída. Fotos conferidas neste aparelho.')
    assert.deepEqual(writes,[])
    console.log('PASS mobile HTTPS, offline reload, six captures, simulated queue, zero external writes')
  }else{
    await wait('Visita recebida no laboratório.')
    const [id]=await readdir(dir)
    assert.equal((await readdir(join(dir,id))).length,7)
    console.log('PASS camera, stock, offline reload, resume, local receiver')
  }
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false)

  if(visits)await select()
  else await click('Mercado do Parque')
  const file=await page.evaluate(async()=>{
    navigator.mediaDevices.getUserMedia=async()=>{throw new DOMException('blocked','NotAllowedError')}
    const c=document.createElement('canvas')
    c.width=1200;c.height=1600
    return c.toDataURL('image/jpeg').split(',')[1]
  })
  await click('Abrir câmera')
  await wait('Permita a câmera no navegador ou use a do aparelho.')
  await page.locator('input[type=file]').setInputFiles({name:'fixture.jpg',mimeType:'image/jpeg',buffer:Buffer.from(file,'base64')})
  await wait('Foto salva neste aparelho.')
  console.log('PASS permission denied, alternative file capture')
  if(mobile){
    if(!google)assert.deepEqual(writes,[])
    assert.deepEqual(errors,[])
  }else{
  await page.goto(origin+'/style.css') // Isolate DB tests from the running scheduler.
  const metrics=await page.evaluate(async()=>{
    const {openVault}=await import('/storage.mjs')
    const {fresh,day}=await import('/model.mjs')
    const {sendOne}=await import('/sync.mjs')
    const db=await openVault()
    function check(ok,msg){if(!ok)throw new Error(msg)}
    function assertReadyWithoutStock(ready,visit,check){
      check(ready({...visit,stock:{}}),'stock is optional')
      check(ready({...visit,stock:{Alimentos:''}}),'a photo without a stock count can be preserved')
      check(!ready({...visit,stock:{Alimentos:'invalid'}}),'invalid quantity is rejected')
    }
    const mustFail=async fn=>{try{await fn()}catch{return}throw new Error('should fail')}
    const data=new Uint8Array(100000)
    data.set([255,216]);data.set([255,217],data.length-2)
    const blob=new Blob([data],{type:'image/jpeg'})
    const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),n=>n.toString(16).padStart(2,'0')).join('')
    async function visit(n){
      let v=await db.save(fresh('Mercado Central'),{step:1,industry:'Alimentos'},{blob,hash})
      for(let i=0;i<(n-4)/2;i++)v=await db.save(v,{}, {blob,hash})
      v=await db.save(v,{step:3,stock:{Alimentos:'0'}},{blob,hash})
      for(let i=0;i<(n-4)/2;i++)v=await db.save(v,{}, {blob,hash})
      v=await db.save(v,{step:5,industry:null,returns:{Alimentos:false}},{blob,hash})
      v=await db.save(v,{}, {blob,hash})
      return db.finish(v)
    }
    const original=IDBObjectStore.prototype.put
    IDBObjectStore.prototype.put=function(...args){
      if(this.name==='visits')throw new DOMException('full','QuotaExceededError')
      return original.apply(this,args)
    }
    await mustFail(()=>db.save(fresh('Mercado Central'),{step:1},{blob,hash}))
    IDBObjectStore.prototype.put=original
    check((await db.active()).photos.length===1,'previous draft protected')
    const count=async()=>new Promise((resolve,reject)=>{
      const r=indexedDB.open('criativa-reserva-laboratorio-v1')
      r.onsuccess=()=>{
        const q=r.result.transaction('files').objectStore('files').count()
        q.onsuccess=()=>{resolve(q.result);r.result.close()}
        q.onerror=reject
      }
    })
    check(await count()===7,'file rollback')
    // A second draft cannot replace the first in this single-user sandbox.
    const draft=await db.active()
    await mustFail(()=>db.save(fresh('Mercado Central'),{step:1},{blob,hash}))
    check((await db.active()).id===draft.id,'draft conflict')
    let test=await db.save(draft,{step:1,industry:'Alimentos'})
    test=await db.save(test,{step:3,stock:{Alimentos:'0'}},{blob,hash})
    test=await db.save(test,{step:5,industry:null,returns:{Alimentos:false}},{blob,hash})
    test=await db.save(test,{}, {blob,hash})
    test=await db.finish(test)
    for(const p of test.photos)test=await db.acknowledge(test,{visit:test.id,photo:p.id,hash:p.hash})
    await db.acknowledge(test,{visit:test.id,complete:true,ids:test.photos.map(p=>p.id)})
    const {ready}=await import('/model.mjs')
    assertReadyWithoutStock(ready,test,check)
    const old=await visit(4)
    await mustFail(()=>db.acknowledge(old,{visit:old.id,photo:old.photos[0].id,hash:'bad'}))
    const originalFetch=window.fetch
    window.fetch=async(...args)=>{await originalFetch(...args);throw Error('lost reply')}
    await mustFail(()=>sendOne(db,old))
    window.fetch=originalFetch
    const replay=await sendOne(db,old)
    check(replay.sent===1,'idempotent retry')
    await mustFail(()=>db.defer(old))
    await db.defer(replay)
    const now=Date.now
    let peak=0, pruned=0
    for(let d=0;d<30;d++){
      Date.now=()=>now()+day*d
      let v=await visit(34)
      for(const p of v.photos)v=await db.acknowledge(v,{visit:v.id,photo:p.id,hash:p.hash})
      await mustFail(()=>db.acknowledge(v,{visit:v.id,complete:true,ids:[]}))
      await db.acknowledge(v,{visit:v.id,complete:true,ids:v.photos.map(p=>p.id)})
      while(await db.prune())pruned++
      peak=Math.max(peak,await count())
    }
    Date.now=()=>now()+day*32
    while(await db.prune())pruned++
    const retained=await count()
    check(retained===4&&await db.pending()===1&&pruned===32,'retention')
    check((await db.photo(old,old.photos[0])).size===100000,'old photo lost')
    Date.now=now
    return {days:30,syntheticPhotos:1020,peakAfterCleanup:peak,retained,pruned}
  })
  console.log('PASS rollback, conflicting revisions, lost reply, invalid receipt and retention',metrics)
  assert.deepEqual(errors,[])
  }
}finally{
  await browser?.close()
  server.close()
  await rm(dir,{recursive:true,force:true})
}