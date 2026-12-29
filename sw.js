const V='v26',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','pdf.min.js','pdf.worker.min.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=V&&n!='files').map(n=>caches.delete(n)))).then(()=>clients.claim())));
async function fresh(req){const c=await caches.open(V),stop=new AbortController(),t=setTimeout(()=>stop.abort(),4000);
try{const r=await fetch(req.url,{cache:'no-cache',signal:stop.signal});if(!r.ok)throw 0;await c.put('index.html',r.clone());return r}
catch(e){return await c.match('index.html')||fetch(req)}finally{clearTimeout(t)}}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(u.origin!=location.origin||/(version|list)\.json$/.test(u.pathname))return;
if(u.pathname.endsWith('/sadam-study/')||u.pathname.endsWith('/index.html'))e.respondWith(fresh(e.request));
else e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
