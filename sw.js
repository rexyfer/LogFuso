// Supaya LogFuso tetap terbuka tanpa internet. Selalu ambil versi terbaru dulu.
const NAMA='logfuso-v1',ISI=['./','./index.html','./icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(NAMA).then(c=>c.addAll(ISI)))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),sendiri=u.origin===self.location.origin;
  if(e.request.method!=='GET'||u.searchParams.has('cek'))return;
  e.respondWith((async()=>{
    const c=await caches.open(NAMA);
    try{const r=await fetch(e.request,sendiri?{cache:'no-cache'}:{});if(r.ok)c.put(e.request,r.clone());return r}
    catch(x){return await c.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await c.match('./index.html'):undefined)||Response.error()}
  })());
});
