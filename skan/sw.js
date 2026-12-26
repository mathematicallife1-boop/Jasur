// Səhifə internet olanda yenilənir, olmayanda yaddaşdan açılır
const C='cavabskan-1',F=['./','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('cavabskan-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||(u.origin!==location.origin&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
  const key=r.mode==='navigate'?'./':r;
  e.respondWith((async()=>{const c=await caches.open(C);try{const n=await fetch(r);if(n.ok||n.type==='opaque')e.waitUntil(c.put(key,n.clone()));return n}catch(x){const m=await c.match(key);if(m)return m;throw x}})())});
