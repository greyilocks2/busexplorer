const CACHE='gm-explorer-20261217-v10.0';const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','worker.js','wasm_exec.js','planner.wasm','timetable.gob.gz','stop-routes.json','places.json','shapes.json','stop-details.json'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('gm-explorer-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===self.location.origin)e.respondWith(caches.open(CACHE).then(c=>c.match(e.request)).then(r=>r||fetch(e.request)))});
