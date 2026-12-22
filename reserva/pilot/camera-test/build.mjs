import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises'
import {join} from 'node:path'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'
const hash=s=>createHash('sha256').update(s).digest('hex')
export async function addCameraTest(dir,until,pairs){
  assert(Number.isSafeInteger(until)&&until>Date.now())
  const origin='https://roteiros--criativa-reserva-7m42.netlify.app'
  const grants={}
  for(const {send,read} of pairs){
    assert(/^t\.[a-f0-9]{48}$/.test(send)&&/^p\.[a-f0-9]{48}$/.test(read))
    const id=hash('camera:'+send)
    grants[hash(send)]={id,read:false}
    grants[hash(read)]={id,read:true}
  }
  assert.equal(Object.keys(grants).length,pairs.length*2)
  const dest=join(dir,'public','camera')
  await mkdir(dest,{recursive:true})
  for(const file of ['index.html','style.css','check.mjs'])await copyFile(new URL(file,import.meta.url),join(dest,file))
  const source=await readFile(new URL('function.mjs',import.meta.url),'utf8')
  await writeFile(join(dir,'functions','camera-check.mjs'),source+'\nexport default monitor('+JSON.stringify({origin,until,grants})+')\n')
}