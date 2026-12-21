import {createHmac,timingSafeEqual} from 'node:crypto'
import {receiver,rows,digest} from './roster.mjs'
import {accept} from './reserva.mjs'
import {validHash} from '../web/model.mjs'

const deny=()=>({statusCode:403,body:'{}',headers:{'Cache-Control':'no-store'}})
const stamp=(owner,data)=>createHmac('sha256',process.env.RESERVA_SIGN)
  .update(JSON.stringify(['visit-v1',owner,data])).digest('hex')

export function visits(config){
  const route=receiver(config,async(result,person,owner,source,signal)=>{
    const industries=[...new Set((await rows(source,'INDUSTRIAS',signal)).map(r=>r.A).filter(Boolean))]
    if(!industries.length||industries.length>12||industries.some(i=>i.length>80||i in Object.prototype))
      throw Error('invalid industries')
    result.stores=result.stores.map(store=>{
      const assignment={...store,day:result.day,promoter:person.B,promoterId:person.A,industries}
      return {...assignment,proof:stamp(owner,assignment)}
    })
  })
  return async event=>{
    const h=event.headers||{},token=h['x-reserva']||''
    if(event.httpMethod!=='POST'||event.rawQuery||Object.keys(event.queryStringParameters||{}).length||
      h.origin!==config.origin||!/^v\.[a-f0-9]{64}$/.test(token)||Date.now()>=config.until||
      !process.env.RESERVA_SIGN||!process.env.RESERVA_INGRESS)return deny()
    const owner=digest(token)
    if(!config.allow[owner])return deny()
    if(h['x-route'])return h['x-assignment']||h['x-photo']?deny():route(event)
    // A persisted day ticket allows reconciliation after midnight without
    // reassigning an offline visit to another person, date or store.
    try{
      const {proof,...data}=JSON.parse(decodeURIComponent(h['x-assignment']))
      if(!validHash(proof)||!timingSafeEqual(Buffer.from(stamp(owner,data)),Buffer.from(proof)))return deny()
      return accept(event,{...data,proof})
    }catch{return deny()}
  }
}
