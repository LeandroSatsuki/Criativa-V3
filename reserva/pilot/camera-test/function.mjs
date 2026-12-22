import {getStore} from '@netlify/blobs'
import {createHash} from 'node:crypto'

const permissions=['prompt','granted','denied','unknown']
const results=['started','image','blocked','no_access','busy','unavailable','timeout','interrupted','failed']
const reply=(status,payload={})=>Response.json(payload,{status,headers:{'Cache-Control':'private, no-store'}})

export function monitor({origin,until,grants}){
  return async request=>{
    if(request.method!=='POST'||request.headers.get('origin')!==origin||Date.now()>=until)return reply(403)
    const digest=createHash('sha256').update(request.headers.get('x-camera-key')||'').digest('hex')
    const grant=grants[digest]
    if(!grant)return reply(403)
    if(Number(request.headers.get('content-length'))>256)return reply(413)
    try{
      const store=getStore({name:'reserva-camera-check-v1',consistency:'strong'})
      if(grant.read){
        if(await request.text())return reply(403)
        return reply(200,{last:await store.get(grant.id,{type:'json'})})
      }
      const data=await request.json().catch(()=>null)
      if(!data||Object.keys(data).length!==3||!permissions.includes(data.before)||
        !permissions.includes(data.after)||!results.includes(data.result))return reply(400)
      // Retain only the latest status, never a device identifier, name, photo or error string.
      await store.setJSON(grant.id,{before:data.before,after:data.after,result:data.result,at:Date.now()})
      return reply(200,{received:true})
    }catch{return reply(503)}
  }
}