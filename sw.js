/* Osos Blancos · service worker: la app se puede instalar y abrir sin internet.
   Siempre intenta la red primero (para recibir actualizaciones) y usa la copia
   guardada solo si no hay conexión. No toca Microsoft ni OneDrive. */
const CACHE = 'osos-blancos-v4.7';
const SHELL = ['./', './index.html', './manifest.webmanifest', './vendor/msal-browser.min.js', './vendor/xlsx.mini.min.js', './vendor/jspdf.umd.min.js', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/favicon-64.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; const u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(r).then(res => { if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); } return res; })
    .catch(() => caches.match(r).then(m => m || (r.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
