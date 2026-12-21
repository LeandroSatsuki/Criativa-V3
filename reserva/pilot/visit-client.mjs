import {openVault} from './storage.mjs'
let invite=''
const expires=VISIT_UNTIL
const scopeKey='reserva-visit-scope'
const digest=async s=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s))),b=>b.toString(16).padStart(2,'0')).join('')
const validSession=token=>/^v\.[a-f0-9]{64}$/.test(token)&&Date.now()<expires
export async function connectVisit(){
  const page=typeof document!=='undefined'
  const identity=await openVault(true,'-identity')
  try{
    let token=await identity.getInvite()
    if(page&&location.hash){
      token=location.hash.slice(1)
      history.replaceState(null,'','/visitas/')
      if(!validSession(token))return
      await identity.setInvite(token)
    }
    if(!validSession(token))return
    const scope=await digest(token)
    const vault=await openVault(true,'-'+scope)
    vault.session=token
    vault.scope=scope
    if(page){
      invite=token
      localStorage.setItem(scopeKey,scope)
      const check=()=>{if(localStorage.getItem(scopeKey)!==scope)location.reload()}
      window.addEventListener('storage',check)
      window.addEventListener('pageshow',check)
      window.addEventListener('hashchange',()=>location.reload())
      document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()})
    }
    return vault
  }finally{identity.close()}
}
async function authorized(vault){return validSession(vault.session)}
export async function leaveVisit(vault){
  const identity=await openVault(true,'-identity')
  try{
    if(await identity.getInvite()===vault.session){
      await identity.setInvite('signed-out')
      localStorage.removeItem(scopeKey)
    }
  }finally{identity.close();location.replace('/visitas/')}
}
export function routeOptions(vault){
  return {scope:vault.scope,until:expires,path:'/.netlify/functions/visitas',
    validate:data=>typeof data.name==='string'&&Array.isArray(data.stores)&&data.stores.every(s=>
      s?.id&&s.name&&s.promoter===data.name&&s.day===data.day&&Array.isArray(s.industries)&&
      s.industries.length>0&&/^[a-f0-9]{64}$/.test(s.proof))}
}
