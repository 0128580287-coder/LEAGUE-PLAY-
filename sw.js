const V="lp-shell-2";
const SHELL=["./","index.html","manifest.json","icon-192.png","icon-512.png"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(f=>c.add(new Request(f,{cache:"reload"}))))))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V&&n!=="lp-apps").map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);if(u.origin!==location.origin)return;
if(/apps\.json|dorina-data\.json/.test(u.pathname)){const n=u.pathname.split("/").pop();e.respondWith(fetch(r).then(x=>{const y=x.clone();if(x.ok)caches.open(V).then(c=>c.put(n,y));return x}).catch(()=>caches.match(n)));return}
e.respondWith(caches.match(r,{ignoreSearch:true}).then(x=>x||fetch(r)))});
