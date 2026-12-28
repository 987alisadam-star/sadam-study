const V='v37',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','pdf.min.js','pdf.worker.min.js'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!=V&&n!='files').map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||q.url.includes('version.json'))return;
e.respondWith(caches.match(q,{ignoreSearch:true}).then(r=>r||fetch(q).then(n=>{const u=new URL(q.url);if(n.status==200&&u.origin==location.origin&&F.some(f=>new URL(f,location).pathname==u.pathname)){const copy=n.clone();e.waitUntil(caches.open(V).then(c=>c.put(q,copy)))}return n}).catch(async x=>{if(q.mode=='navigate'){const p=await caches.match('index.html');if(p)return p}throw x})))});
