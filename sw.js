const C='tartufo-3.1',F=['./','index.html','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('tartufo-')&&x!==C&&x!=='luoghi3d').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
e.respondWith((async()=>{const c=await caches.open(C),v=await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await c.match('index.html'):null);
const rete=(r.mode==='navigate'?fetch(r.url,{cache:'no-cache',credentials:'same-origin'}):fetch(r)).then(x=>{if(x.ok&&F.some(f=>new URL(f,self.registration.scope).href===r.url))c.put(r,x.clone());return x});
if(!v)return rete;if(r.mode!=='navigate'){rete.catch(()=>{});return v}
return Promise.race([rete.then(x=>x.ok?x:v),new Promise(k=>setTimeout(()=>k(v),2500))]).catch(()=>v)})())});
