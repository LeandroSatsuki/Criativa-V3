// Chrome, isolated profile. The daily validation is the only request allowed.
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
import {readFile} from 'node:fs/promises'
import {routeDay,day} from '../web/model.mjs'
const {chromium}=await import(pathToFileURL(process.argv[2]).href)
const origin=process.env.RESERVA_PREVIEW
assert(/^https:\/\/[a-f0-9]{24}--criativa-reserva-7m42[.]netlify[.]app$/.test(origin))
const {invite}=JSON.parse(await readFile(process.env.RESERVA_GOOGLE_TEST,'utf8'))
const browser=await chromium.launch({channel:'chrome'})
try{
  const context=await browser.newContext({viewport:{width:360,height:680},isMobile:true})
  const page=await context.newPage()
  page.setDefaultTimeout(12000)
  let mode='real',requests=0
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  await context.route('**/*',route=>{
    const req=route.request()
    if(new URL(req.url()).origin!==origin)return route.abort()
    if(req.method()==='GET')return route.continue()
    assert.equal(req.headers()['x-route'],'today')
    requests++
    if(mode==='real')return route.continue()
    return route.fulfill({json:{day:routeDay(Date.now()+(mode==='tomorrow'?day:0)),stores:['Mercado do Parque']}})
  })
  await page.addInitScript(({invite,origin})=>{
    if(location.origin!==origin)return
    if(!navigator.serviceWorker.controller)location.hash=invite
    const now=Date.now
    Date.now=()=>now()+(sessionStorage.tomorrow?86400000:0)
  },{invite,origin})
  const click=name=>page.getByRole('button',{name,exact:true}).click()
  const visible=text=>page.getByText(text,{exact:true}).first().waitFor()
  await page.goto(origin)
  await visible('Progresso da visita')
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
  await click('Selecionar Loja')
  await click('Mercado Central')
  const jpeg=await page.evaluate(()=>document.createElement('canvas').toDataURL('image/jpeg').split(',')[1])
  await page.locator('input[type=file]').setInputFiles({name:'a.jpg',mimeType:'image/jpeg',buffer:Buffer.from(jpeg,'base64')})
  await visible('Foto salva neste aparelho.')
  const draft=()=>page.evaluate(async()=>{
    const db=await (await import('/storage.mjs')).openVault()
    const v=await db.active()
    const file=await db.photo(v,v.photos[0])
    db.close()
    return [v.id,v.store,v.photos[0].hash,file.size]
  })
  const before=await draft()
  await context.setOffline(true)
  await page.reload()
  await visible('Registro em andamento')
  assert.equal(requests,1)
  await page.evaluate(()=>{sessionStorage.tomorrow='1';window.dispatchEvent(new Event('pageshow'))})
  const blocked=async()=>{
    await visible('Roteiro de hoje')
    assert(await page.locator('#view').isHidden())
  }
  await blocked()
  await page.reload()
  await blocked()
  assert.deepEqual(await draft(),before)
  mode='yesterday'
  await context.setOffline(false)
  await page.getByText(/Não foi possível confirmar/).waitFor()
  await blocked()
  mode='tomorrow'
  await click('Atualizar roteiro')
  await visible('Registro em andamento')
  assert.deepEqual(await draft(),before)
  assert(await page.getByRole('button',{name:'Mercado do Parque'}).isDisabled())
  await click('Mercado Central · Retomar visita')
  await visible('Capturar Fachada')
  await context.setOffline(true)
  await page.reload()
  await visible('Registro em andamento')
  assert.deepEqual(await draft(),before)
  assert.equal(requests,3)
  assert.deepEqual(errors,[])
  console.log('PASS same day offline, day change, stale response rejected, new route, previous draft and photo preserved')
}finally{await browser.close()}
