import {createHash} from 'node:crypto'
import {routeDay} from '../web/model.mjs'
import {getStoresForUser} from '../../netlify/functions/_shared/store-routes.ts'

// Never select D (password), G (telephone), addresses or tax identifiers.
const columns={
  INDUSTRIAS:{A:'INDUSTRIAS'},
  PROMOTORES:{A:null,B:'NOME',C:'USUARIO',E:'REGIONAL',F:'ROLE',H:'STATUS'},
  CADASTRO_LOJAS:{A:'IDLOJA',C:'NOMELOJA',J:'REGIONALLOJA',L:'IDPROMOTORRESPONSAVEL',
    M:'SEGUNDA',N:'TERCA',O:'QUARTA',P:'QUINTA',Q:'SEXTA',R:'SABADO',
    V:'ROTAPROMOTORID',W:'ROTAPROMOTORIDSADICIONAIS'}
}
const norm=s=>String(s||'').normalize('NFD').toUpperCase().replace(/[^A-Z0-9]/g,'')
export const digest=s=>createHash('sha256').update(s).digest('hex')
export const binding=p=>digest(JSON.stringify([p.A,p.C.toLowerCase()]))
export const eligible=p=>/^[1-9]\d*$/.test(p.A)&&!!norm(p.B)&&!!p.C&&p.H==='ATIVO'&&
  (!p.F||p.F==='FIELD_OPS')&&norm(p.E)!=='SUPERVISOR'

export async function rows(source,tab,signal){
  if(!/^[\w-]{20,100}$/.test(source))throw Error('source')
  const keys=Object.keys(columns[tab])
  const url=new URL('https://docs.google.com/spreadsheets/d/'+source+'/gviz/tq')
  url.search=new URLSearchParams({tqx:'out:json',sheet:tab,headers:'1',tq:'select '+keys.join(',')})
  const r=await fetch(url,{method:'GET',cache:'no-store',redirect:'error',signal})
  if(!r.ok)throw Error('source unavailable')
  const s=await r.text()
  const {status,table}=JSON.parse(s.slice(s.indexOf('{'),s.lastIndexOf('}')+1))
  if(status!=='ok'||!table?.rows?.length||table.cols.length!==keys.length||
    keys.some((k,i)=>table.cols[i].id!==k||columns[tab][k]&&norm(table.cols[i].label)!==columns[tab][k]))
    throw Error('unexpected schema')
  return table.rows.map(r=>Object.fromEntries(keys.map((k,i)=>[k,String(r.c[i]?.v??'').trim()])))
}
export function assigned(person,records,now){
  if(!eligible(person))throw Error('invalid role')
  const stores=records.filter(r=>r.C).map(r=>({
    id:r.A,name:r.C,region:r.J,responsible:r.L,routePromoterId:r.V,routePromoterIds:[r.W],
    routeDays:[...'MNOPQR'].flatMap((k,i)=>norm(r[k])==='X'?[i+1]:[])
  }))
  if(!stores.length||stores.some(s=>!s.id)||new Set(stores.map(s=>s.id)).size!==stores.length)
    throw Error('invalid catalog')
  const user={id:person.A,name:person.B,role:'FIELD_OPS',status:'ATIVO'}
  const list=getStoresForUser({stores},user,now)
  return {day:routeDay(now.getTime()),name:person.B,stores:list.map(({id,name,region})=>({id,name,region}))}
}
const response=(statusCode,data={})=>({statusCode,headers:{'Content-Type':'application/json','Cache-Control':'private, no-store'},body:JSON.stringify(data)})
export function receiver({allow,until,origin},decorate){
  return async event=>{
    const h=event.headers||{}
    const key=h['x-reserva']||''
    if(event.httpMethod!=='POST'||h.origin!==origin||event.body||event.rawQuery||
      Object.keys(event.queryStringParameters||{}).length||!(decorate?/^v\.[a-f0-9]{64}$/:/^r\.[a-f0-9]{64}$/).test(key)||
      h['x-route']!=='today'||!(Date.now()<until))return response(403)
    const bound=allow[digest(key)]
    if(!bound)return response(403)
    try{
      const source=process.env.RESERVA_ROUTE_SOURCE
      const signal=AbortSignal.timeout(11500)
      const people=await rows(source,'PROMOTORES',signal)
      const person=people.find(p=>binding(p)===bound)
      if(!person||!eligible(person)||people.filter(p=>p.A===person.A).length!==1)return response(403)
      const records=await rows(source,'CADASTRO_LOJAS',signal)
      const route=assigned(person,records,new Date())
      if(decorate)await decorate(route,person,digest(key),source,signal)
      if(Date.now()>=until)return response(403)
      return response(200,route)
    }catch{return response(503)}
  }
}
