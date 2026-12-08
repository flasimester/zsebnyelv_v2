/* Zsebnyelv service worker: makes the app work offline.
   Own files are cached on install; Google Fonts are cached the first time they load. */
const VERSION = '__VERSION__';
const CORE = `zsebnyelv-core-${VERSION}`;
const FONTS = 'zsebnyelv-fonts';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'assets/logo.svg', 'assets/logo-192.png', 'assets/logo-512.png', 'assets/favicon-32.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CORE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('zsebnyelv-core-') && k !== CORE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    // fonts: serve from cache, refresh in the background
    e.respondWith(caches.open(FONTS).then(cache => cache.match(req).then(hit => {
      const net = fetch(req).then(res => { if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()); return res; }).catch(() => hit);
      return hit || net;
    })));
    return;
  }
  if (url.origin !== location.origin) return;
  // pages: network first (so updates show up), cache as the offline fallback
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => { caches.open(CORE).then(c => c.put(req, res.clone())); return res; })
      .catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => { caches.open(CORE).then(c => c.put(req, res.clone())); return res; })));
});
