const C="disha-v6",F=["./","index.html","vault.js","manifest.webmanifest","6-8-icon-192.png","7-9-icon-512.png","8-10-icon-maskable.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{const u=e.request.url;if(e.request.method!=="GET"||/app\.enc|a\.enc|\.bin|googleapis/.test(u))return;e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)))});
