import {day, MAX, ready, group} from './model.mjs'

const result = request => new Promise((resolve,reject)=>{
  request.onsuccess=()=>resolve(request.result)
  request.onerror=()=>reject(request.error)
})
export async function openVault(withInvite=false,scope=''){
  const request=indexedDB.open('criativa-reserva-laboratorio-v1'+scope,withInvite?2:1)
  request.onupgradeneeded=event=>{
    if(withInvite)request.result.createObjectStore('access')
    if(event.oldVersion>=1)return
    const visits=request.result.createObjectStore('visits',{keyPath:'id'})
    visits.createIndex('active','slot',{unique:true})
    visits.createIndex('due','due')
    visits.createIndex('expires','expires')
    request.result.createObjectStore('files')
  }
  const db=await result(request)
  db.onversionchange=()=>db.close()
  // Only IndexedDB requests may be awaited during this transaction.
  async function run(write,fn){
    const tx=db.transaction(['visits','files'],write?'readwrite':'readonly',{durability:'strict'})
    const done=new Promise((resolve,reject)=>{
      tx.oncomplete=resolve
      tx.onabort=()=>reject(tx.error || new Error('Operação interrompida'))
    })
    try{
      const value=await fn(tx.objectStore('visits'),tx.objectStore('files'))
      await done
      return value
    }catch(err){
      try{tx.abort()}catch{}
      await done.catch(()=>{})
      throw err
    }
  }
  async function access(value,key='pilot'){
    const tx=db.transaction('access',value?'readwrite':'readonly')
    const store=tx.objectStore('access')
    const req=value?store.put(value,key):store.get(key)
    return new Promise((resolve,reject)=>{
      tx.oncomplete=()=>resolve(req.result)
      tx.onabort=()=>reject(tx.error)
    })
  }
  async function change(v,fn){
    return run(true,async(visits,files)=>{
      const old=await result(visits.get(v.id))
      if((old ? old.rev!==v.rev || old.state!==v.state : v.rev!==0))
        throw new Error('A visita mudou em outra tela. Reabra a reserva.')
      const next=old || structuredClone(v)
      await fn(next,files)
      next.rev++
      await result(visits.put(next))
      return next
    })
  }
  const read=(index,bound)=>run(false,visits=>result(visits.index(index).get(bound)))
  return {
    close:()=>db.close(),
    getRoute:()=>access(null,'route'),
    setRoute:value=>access(value,'route'),
    getInvite:()=>access(),
    setInvite:value=>access(value),
    active:()=>read('active','draft'),
    pending:()=>run(false,visits=>result(visits.index('due').count())),
    next:now=>read('due',IDBKeyRange.upperBound(now)),
    photo:(v,p)=>run(false,(_,files)=>result(files.get([v.id,p.id]))),
    save:(v,patch={},photo)=>change(v,async(next,files)=>{
      if(next.state!=='draft'||(!next.rev&&!photo))throw new Error('Registro inválido')
      if(photo){
        const {blob,hash}=photo
        const section=group(next)
        if(blob.type!=='image/jpeg'||!blob.size||blob.size>MAX ||
          section.length>=([0,5].includes(next.step)?1:30)) throw new Error('Verifique a foto ou o limite desta etapa.')
        const id=crypto.randomUUID(), at=Date.now()
        await result(files.add(blob,[next.id,id]))
        const saved=await result(files.get([next.id,id]))
        if(saved?.size!==blob.size)throw new Error('Não foi possível conferir a gravação.')
        next.photos.push({id,at,step:next.step,industry:next.industry,hash})
        if(next.step===0)next.start=at
      }
      next.slot='draft'
      for(const field of ['step','industry','stock','returns']) if(field in patch)next[field]=patch[field]
    }),
    finish:v=>change(v,next=>{
      if(next.state!=='draft'||!ready(next,next.assignment))throw new Error('Confira as etapas da visita.')
      delete next.slot
      Object.assign(next,{state:'pending',end:Date.now(),due:Date.now(),sent:0,failures:0})
    }),
    acknowledge:(v,receipt)=>change(v,next=>{
      if(next.state!=='pending'||receipt.visit!==v.id)throw new Error('Resposta incompatível')
      const p=next.photos[next.sent]
      if(p){
        if(receipt.photo!==p.id||receipt.hash!==p.hash)throw new Error('Foto sem confirmação')
        next.sent++
        next.due=Date.now()
      }else{
        if(!ready(next,next.assignment)||receipt.complete!==true||receipt.ids?.length!==next.photos.length ||
          !next.photos.every((p,i)=>receipt.ids[i]===p.id))throw new Error('Visita sem confirmação')
        next.state='confirmed'
        delete next.due
        next.expires=Date.now()+day
      }
      next.failures=0
    }),
    defer:v=>change(v,next=>{
      if(next.state!=='pending')throw new Error('Visita não pendente')
      next.failures++
      next.due=Date.now()+Math.min(300000,5000*2**Math.min(6,next.failures-1))
    }),
    // One visit at a time. Never scan the photo store or read the payloads.
    prune:(now=Date.now())=>run(true,async(visits,files)=>{
      const v=await result(visits.index('expires').get(IDBKeyRange.upperBound(now)))
      if(!v||v.state!=='confirmed'||v.sent!==v.photos.length||!ready(v,v.assignment))return false
      for(const p of v.photos)files.delete([v.id,p.id])
      visits.delete(v.id)
      return true
    })
  }
}