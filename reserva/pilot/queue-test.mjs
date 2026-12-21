// Exercise the worker without a live endpoint or photos.
import {readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
const source=await readFile(new URL('./queue.mjs',import.meta.url),'utf8')
const {runBackground}=await import('data:text/javascript;base64,'+Buffer.from(`
  const authorized=async vault=>vault.valid
  const sendOne=(vault,v)=>vault.send(v)
  const navigator={onLine:true,locks:{
    request:async(name,options,fn)=>{
      if(globalThis.held)return fn(null)
      globalThis.held=true
      try{return await fn(true)}finally{globalThis.held=false}
    }
  }}
`+source).toString('base64'))
let calls=0,visible=true,remaining=true
const clients={matchAll:async()=>visible?[{visibilityState:'visible'}]:[]}
const vault={
  valid:true,
  next:async()=>remaining?{sent:0,due:0,photos:[{}],store:'X'}:null,
  send:async v=>{
    calls++
    await new Promise(resolve=>setTimeout(resolve,10))
    remaining=false
    return {...v,state:'confirmed'}
  }
}
await runBackground(vault,clients)
assert.equal(calls,0)
visible=false
await runBackground({...vault,valid:false},clients)
assert.equal(calls,0)
await Promise.all([runBackground(vault,clients),runBackground(vault,clients)])
assert.equal(calls,1)
console.log('PASS visible page takes priority, invitation required, concurrent workers send once')
