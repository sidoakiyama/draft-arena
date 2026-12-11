const CACHE='draft-arena-shell-v25b';
const CORE=['./','./index.html','./art21.js','./arena-icon.png','./apple-touch-icon.png','./arena-icon-192.png','./arena-icon-512.png','./manifest.webmanifest','./test.webmanifest'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('draft-arena-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const req=e.request,u=new URL(req.url);if(req.method!=='GET'||u.origin!==self.location.origin||!u.pathname.startsWith(new URL(self.registration.scope).pathname))return;
if(req.mode==='navigate'){e.respondWith(fetch(req).then(res=>{if(res.ok&&(u.pathname===new URL(self.registration.scope).pathname||u.pathname===new URL('./index.html',self.registration.scope).pathname)){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put('./',copy)))}return res}).catch(async()=>{const c=await caches.open(CACHE);return await c.match('./')||await c.match('./index.html')||Response.error()}));return;}
if(!CORE.some(p=>new URL(p,self.registration.scope).pathname===u.pathname))return;
e.respondWith(fetch(req).then(res=>{if(res.ok){const copy=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(req,copy)))}return res}).catch(()=>caches.match(req,{ignoreSearch:true}).then(r=>r||Response.error())));
});