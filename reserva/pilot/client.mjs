// Personal pilot invite travels in the fragment, never in query parameters.
const storageKey='reserva-google-invite-v1'
const invite=location.hash.slice(1)||localStorage.getItem(storageKey)||''
export async function authorized(){
  const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(invite))
  const value=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')
  if(value!=='INVITE_HASH'||Date.now()>=INVITE_UNTIL)return false
  localStorage.setItem(storageKey,invite)
  history.replaceState(null,'','/')
  return true
}

export async function sendOne(vault,v,signal){
  const {id,store,start,photos,stock,returns}=v
  const p=photos[v.sent]
  const headers={'x-reserva':invite}
  if(p)headers['x-photo']=JSON.stringify({id,store,start,p,index:v.sent})
  const body=p?await vault.photo(v,p):JSON.stringify({id,store,start,photos,stock,returns})
  if(!body)throw new Error('Foto indisponível')
  for(let n=0;n<5;n++){
    if(signal.aborted)throw new Error('Pausa na captura')
    const r=await fetch('/.netlify/functions/reserva',{method:'POST',headers,signal,redirect:'error',
      body:n&&p?null:body})
    if(r.status===202)continue
    if(!r.ok)throw new Error('Aguardando confirmação')
    const receipt=await r.json()
    if(p&&!/^[a-f0-9]{64}$/.test(receipt.proof))throw new Error('Comprovante inválido')
    return vault.acknowledge(v,receipt)
  }
  throw new Error('Aguardando processamento')
}
