// Personal pilot invite travels in the fragment, never in query parameters.
let invite=''
export async function authorized(vault){
  const inPage=typeof document!=='undefined'
  invite=(inPage&&location.hash.slice(1))||await vault.getInvite()||''
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(invite))
  const value=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')
  if(value!=='INVITE_HASH'||Date.now()>=INVITE_UNTIL)return false
  if(inPage&&location.hash){
    await vault.setInvite(invite)
    history.replaceState(null,'','/')
  }
  return true
}

export async function sendOne(vault,v,signal){
  const {id,store,start,photos,stock,returns}=v
  const p=photos[v.sent]
  const headers={'x-reserva':vault.session||invite}
  if(p)headers['x-photo']=JSON.stringify({id,store,start,p,index:v.sent})
  if(v.assignment){
    headers['x-assignment']=encodeURIComponent(JSON.stringify(v.assignment))
    if(p)headers['x-photo']=encodeURIComponent(headers['x-photo'])
  }
  const body=p?await vault.photo(v,p):JSON.stringify({id,store,start,end:v.end,photos,stock,returns})
  if(!body)throw new Error('Foto indisponível')
  for(let n=0;n<6;n++){
    if(signal.aborted)throw new Error('Pausa na captura')
    const r=await fetch('/.netlify/functions/reserva',{method:'POST',headers,signal,redirect:'error',
      body:n&&p?null:body})
    if(r.status===202)continue
    if([400,403,409].includes(r.status))throw Object.assign(new Error('Envio não confirmado'),{status:r.status})
    if(!r.ok)throw new Error('Aguardando confirmação')
    const receipt=await r.json()
    if(p&&!/^[a-f0-9]{64}$/.test(receipt.proof))throw new Error('Comprovante inválido')
    return vault.acknowledge(v,receipt)
  }
  throw new Error('Aguardando processamento')
}
