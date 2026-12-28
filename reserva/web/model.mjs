export const stores = ['Mercado Central', 'Mercado do Parque']
export const industries = ['Alimentos', 'Bebidas']
export const steps = ['Entrada','Antes','Estoque','Depois','Trocas','Saída']
const calendar=new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'})
export const routeDay=(now=Date.now())=>calendar.format(now)
export const day = 86400000
export const MAX = 120 * 1024
export const validId = id => typeof id === 'string' && /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(id)
export const validHash = h => typeof h === 'string' && /^[a-f0-9]{64}$/.test(h)
export const validQty = q => typeof q === 'string' && /^\d{1,6}$/.test(q)
export const group = (v,step=v.step,industry=v.industry) =>
  v.photos.filter(p=>p.step===step && p.industry===industry)

export function fresh(store) {
  return { id:crypto.randomUUID(),store,rev:0,step:0,industry:null,photos:[],stock:{},returns:{},state:'draft' }
}
export function completed(v,i) {
  return group(v,1,i).length && group(v,3,i).length && (v.stock?.[i]===undefined || v.stock[i]==='' || validQty(v.stock[i])) &&
    (v.returns[i]===true ? group(v,4,i).length>0 : v.returns[i]===false && !group(v,4,i).length)
}
export function ready(v,assignment) {
  const allowed=assignment?.industries||industries
  const storeOK=assignment?v.store===assignment.name:stores.includes(v.store)
  if(!validId(v.id)|| !storeOK|| !Array.isArray(v.photos) ||
     v.photos.length>2+120*allowed.length || new Set(v.photos.map(p=>p.id)).size!==v.photos.length ||
     !v.photos.every(p=>validId(p.id)&&validHash(p.hash)&&Number.isInteger(p.step)&&steps[p.step] &&
       (p.step===0||p.step===5 ? p.industry===null : allowed.includes(p.industry)))) return false
  const used=allowed.filter(i=>v.photos.some(p=>p.industry===i))
  return group(v,0,null).length===1 && group(v,5,null).length===1 &&
    used.length>0 && used.every(i=>completed(v,i) && [1,2,3,4].every(s=>group(v,s,i).length<=30))
}