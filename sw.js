/* WarSor service worker: instant repeat loads and offline play of everything already played. */
const V = 'warsor-3.4-1';
const SHELL = ['./', 'index.html', 'css/site.css', 'js/site.js', 'manifest.json', 'media/emblem.svg', 'media/art/hero-m.webp', 'media/icon-192.png',
  'fonts/cinzel-decorative-latin-900-normal.woff2', 'fonts/poppins-latin-400-normal.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('warsor-') && k !== V).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
const fresh = (u) => /\.(html|js|css|json)$/.test(u.pathname) || u.pathname.endsWith('/');
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET' || r.headers.has('range')) return;
  const u = new URL(r.url); if (u.origin !== location.origin || /\.mp4$/.test(u.pathname) || u.pathname.startsWith('/portfolio/') || u.pathname.startsWith('/profile/')) return;
  if (r.mode === 'navigate' || fresh(u)) {   // network first: code and pages are always current, cache is the offline fallback
    e.respondWith(fetch(r, { cache: 'no-cache' }).then(res => { if (res.ok) { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); } return res; }).catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(r).then(m => m || fetch(r).then(res => { if (res.ok && res.type === 'basic') { const c = res.clone(); caches.open(V).then(x => x.put(r, c)); } return res; })));   // art, models, textures, voices, fonts
});
