// One immutable shell per build. Never cache photographs or the receiver.
const version='reserva-shell-1'
const paths=['/','/style.css','/app.mjs','/model.mjs','/storage.mjs','/camera.mjs','/sync.mjs']
self.addEventListener('install',e=>e.waitUntil(caches.open(version).then(c=>c.addAll(paths))))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith('reserva-shell-')&&name!==version)await caches.delete(name)
  await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url)
  if(e.request.method==='GET'&&url.origin===location.origin&&paths.includes(url.pathname))
    e.respondWith(caches.open(version).then(async c=>await c.match(url.pathname)||fetch(e.request)))
})