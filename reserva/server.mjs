// Local test receiver only. Never load application credentials or proxy requests.
import {createServer} from 'node:http'
import {readFile,writeFile,mkdir,link,unlink} from 'node:fs/promises'
import {randomUUID,createHash} from 'node:crypto'
import {join} from 'node:path'
import {fileURLToPath} from 'node:url'
import {ready,validId,MAX} from './web/model.mjs'

const types={'html':'text/html','mjs':'text/javascript','css':'text/css'}
export const assets=['index.html','style.css','app.mjs','model.mjs','storage.mjs','camera.mjs','sync.mjs','sw.mjs']
const hash=bytes=>createHash('sha256').update(bytes).digest('hex')
async function immutable(path,data){
  const tmp=path+'.'+randomUUID()
  await writeFile(tmp,data,{flag:'wx',flush:true})
  try{await link(tmp,path)}
  catch(e){
    if(e.code!=='EEXIST'||!(await readFile(path)).equals(data))throw e
  }finally{await unlink(tmp)}
}

export function laboratory(dir){
  return createServer(async(req,res)=>{
    const origin='http://127.0.0.1:'+req.socket.localPort
    res.setHeader('Content-Security-Policy',"default-src 'self'; img-src 'self' blob:; media-src 'self' blob:; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'")
    res.setHeader('Cache-Control','no-store')
    res.setHeader('X-Content-Type-Options','nosniff')
    const reply=(code,obj={})=>res.writeHead(code,{'Content-Type':'application/json'}).end(JSON.stringify(obj))
    try{
      if('http://'+req.headers.host!==origin)return reply(403)
      const asset=req.url==='/'?'index.html':req.url.slice(1)
      if(req.method==='GET'&&assets.includes(asset)){
        const body=await readFile(new URL('./web/'+asset,import.meta.url))
        return res.writeHead(200,{'Content-Type':types[asset.split('.').pop()]+'; charset=utf-8'}).end(body)
      }
      if(req.method!=='PUT'||req.headers.origin!==origin)return reply(403)
      const [,lab,id,item,...extra]=req.url.split('/')
      if(lab!=='lab'||!validId(id)||extra.length||!(validId(item)||item==='finish'))return reply(400)
      const parts=[]
      let size=0
      for await(const chunk of req){
        size+=chunk.length
        if(size>MAX)return reply(413)
        parts.push(chunk)
      }
      const body=Buffer.concat(parts)
      const folder=join(dir,id)
      await mkdir(folder,{recursive:true})
      if(item!=='finish'){
        if(body[0]!==255||body[1]!==216||body.at(-2)!==255||body.at(-1)!==217)return reply(400)
        await immutable(join(folder,item+'.jpg'),body)
        return reply(200,{visit:id,photo:item,hash:hash(body)})
      }
      const visit=JSON.parse(body.toString())
      if(visit.id!==id||!ready(visit))return reply(422)
      for(const p of visit.photos){
        if(hash(await readFile(join(folder,p.id+'.jpg')))!==p.hash)return reply(409)
      }
      await immutable(join(folder,'visit.json'),body)
      reply(200,{visit:id,complete:true,ids:visit.photos.map(p=>p.id)})
    }catch{reply(409)}
  })
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const dir=join(process.env.LOCALAPPDATA||process.cwd(),'CriativaReservaDados')
  laboratory(dir).listen(4179,'127.0.0.1',()=>console.log('Reserva local http://127.0.0.1:4179'))
}