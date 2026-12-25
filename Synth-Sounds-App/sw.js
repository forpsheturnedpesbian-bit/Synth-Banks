const V="synths-v24";
const CORE=["./","index.html","prophet.html","dx7.html","bs2.html","sv2.html","shim.js","seed.json","seed2.json","manifest-prophet.json","manifest-dx7.json","manifest-bs2.json","manifest-synths.json",
"icons/synths-180.png","icons/synths-192.png","icons/synths-512.png","icons/prophet-180.png","icons/prophet-192.png","icons/prophet-512.png","icons/dx7-180.png","icons/dx7-192.png","icons/dx7-512.png","icons/bs2-180.png","icons/bs2-192.png","icons/bs2-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(CORE.map(u=>fetch(u,{cache:"reload"}).then(r=>r.ok?c.put(u,r):null).catch(()=>null)))).then(()=>self.skipWaiting()));});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
  const isPage=r.mode==="navigate"||/\.(html|js|json)(\?|$)/.test(new URL(r.url).pathname)||new URL(r.url).pathname.endsWith("/");
  if(isPage&&new URL(r.url).origin===location.origin){
    e.respondWith(fetch(r,{cache:"no-cache"}).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));}return res;}).catch(()=>caches.match(r,{ignoreSearch:true})));return;}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(hit=>{const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==="opaque")){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));}return res;}).catch(()=>hit);return hit||net;}));});
