const C = 'mundo-olivia-v4';
const LOCAL = ['./', 'index.html', 'fotos.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'icon-180.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(LOCAL)).catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
const put = (r, res) => { if (res && (res.ok || res.type === 'opaque')) { const cp = res.clone(); caches.open(C).then(c => c.put(r, cp)); } return res; };
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin === location.origin) e.respondWith(fetch(r).then(res => put(r, res)).catch(() => caches.match(r, {ignoreSearch: true}).then(m => m || caches.match('index.html'))));
  else if (/jsdelivr\.net|fonts\.googleapis\.com|fonts\.gstatic\.com/.test(u.host)) e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => put(r, res))));
});
