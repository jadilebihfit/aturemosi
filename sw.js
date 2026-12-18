const C = 'aturemosi-1797591638567';
addEventListener('install', e => { skipWaiting(); e.waitUntil(caches.open(C).then(c => c.add('/akseslms'))); });
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') { if (u.pathname === '/akseslms') e.respondWith(fetch(e.request).then(r => { if (r.ok) { const s = r.clone(); caches.open(C).then(c => c.put('/akseslms', s)); } return r; }).catch(() => caches.match('/akseslms'))); return; }
  if (u.pathname.startsWith('/gambar/')) e.respondWith(caches.match(e.request).then(a => a || fetch(e.request).then(r => { if (r.ok) { const s = r.clone(); caches.open(C).then(c => c.put(e.request, s)); } return r; }))); });
