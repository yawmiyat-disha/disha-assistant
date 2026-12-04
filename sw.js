const C="disha-v5",F=["./","index.html","vault.js","manifest.webmanifest","6-8-icon-192.png","7-9-icon-512.png","8-10-icon-maskable.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{if(/app\.enc|a\.enc/.test(e.request.url))return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
