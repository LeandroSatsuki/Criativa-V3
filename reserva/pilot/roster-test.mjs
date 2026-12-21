// No writes to Google. Real data must stay within this isolated test profile.
import {readFile} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {origin} from './build-routes.mjs'
const {chromium}=await import(pathToFileURL(process.argv[2]).href)
const {invite,tokens}=JSON.parse(await readFile(process.env.RESERVA_ROUTE_TEST,'utf8'))
const browser=await chromium.launch({channel:'chrome'})
try{
  const context=await browser.newContext({viewport:{width:360,height:700},isMobile:true})
  const page=await context.newPage()
  page.setDefaultTimeout(15000)
  const errors=[]
  let queries=0
  page.on('pageerror',e=>errors.push(e.name))
  await context.route('**/*',route=>{
    const r=route.request()
    if(new URL(r.url()).origin!==origin)return route.abort()
    if(r.method()!=='GET'){
      assert.equal(r.url(),origin+'/.netlify/functions/roteiro')
      assert.equal(r.headers()['x-route'],'today')
      assert(!r.postData())
      queries++
    }
    return route.continue()
  })
  await page.addInitScript(({origin,invite})=>{
    if(location.origin!==origin)return
    window.opens=0
    navigator.mediaDevices.getUserMedia=async()=>{
      window.opens++
      const canvas=document.createElement('canvas')
      const stream=canvas.captureStream(10)
      const ctx=canvas.getContext('2d')
      const timer=setInterval(()=>{
        if(!stream.active)return clearInterval(timer)
        ctx.fillRect(0,0,30,30)
      },80)
      return stream
    }
    if(!localStorage.getItem('reserva-read-access')&&!sessionStorage.started){
      sessionStorage.started='1'
      location.hash=invite
    }
  },{origin,invite})
  const click=name=>page.getByRole('button',{name,exact:true}).click()
  const ready=async()=>{
    await page.getByRole('heading',{name:'Minha Rota'}).waitFor()
    assert.equal(await page.evaluate(()=>window.opens),0)
    assert.equal(await page.locator('article button').count(),0)
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false)
    assert.equal(page.url(),origin+'/')
  }
  await page.goto(origin)
  await ready()
  const first=await page.locator('.identity small').textContent()
  const count=await page.locator('article').count()
  await page.waitForFunction(()=>!!navigator.serviceWorker.controller)
  await page.getByText(/Quando o Chrome perguntar/).waitFor()
  await context.grantPermissions([],{origin})
  await page.getByText(/Câmera bloqueada/).waitFor()
  assert(await page.getByRole('button',{name:'Testar câmera'}).isDisabled())
  await context.grantPermissions(['camera'],{origin})
  await page.getByText(/Câmera autorizada/).waitFor()
  await click('Testar câmera')
  await page.waitForFunction(()=>!!document.querySelector('video').srcObject)
  await click('Fechar câmera')
  assert(await page.evaluate(()=>window.opens===1&&!document.querySelector('video').srcObject))
  await context.setOffline(true)
  await page.reload()
  await ready()
  assert.equal(await page.locator('article').count(),count)
  await page.getByText(/Câmera autorizada/).waitFor()
  assert.equal(queries,1)
  await page.evaluate(()=>{const now=Date.now();Date.now=()=>now+86400000;window.dispatchEvent(new Event('pageshow'))})
  await page.getByText(/Conecte-se à internet/).waitFor()
  assert.equal(await page.locator('article').count(),0)
  await page.reload()
  await ready()
  await context.setOffline(false)
  const other=Object.values(tokens).find(k=>k!==invite)
  await page.evaluate(k=>{location.hash=k},other)
  await page.waitForFunction(name=>document.querySelector('.identity small').textContent!==name,first)
  await ready()
  assert(first!==await page.locator('.identity small').textContent())
  await click('Sair da consulta')
  await page.getByText(/Abra seu convite/).waitFor()
  assert(await page.evaluate(()=>!localStorage.getItem('reserva-read-day')&&!localStorage.getItem('reserva-read-access')))
  assert.deepEqual(errors,[])
  console.log('PASS read-only, stores',count,'queries',queries,'camera on tap only, release, offline, midnight, user change, exit')
}finally{await browser.close()}
