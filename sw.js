const C='fotoboothku-v1';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','ikon-192.png','ikon-512.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
// jaringan dulu (agar pembaruan masuk), cache jika offline
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const s=r.clone();caches.open(C).then(c=>c.put(e.request,s));return r}).catch(()=>caches.match(e.request)))});
