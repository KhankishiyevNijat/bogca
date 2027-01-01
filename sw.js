const C='bogca-5';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','app.css','map.js','app.js','demo/'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 const put=x=>{if(x.ok){const k=x.clone();caches.open(C).then(c=>c.put(r,k))}return x};
 e.respondWith(/\/(img|fonts)\//.test(r.url)?caches.match(r).then(m=>m||fetch(r).then(put)):fetch(r).then(put).catch(()=>caches.match(r)))});
