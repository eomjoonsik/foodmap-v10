const scope = self.registration.scope;
const cacheName = 'songdo-map-v10-' + new URL(scope).pathname;
self.addEventListener('install', event => event.waitUntil(self.skipWaiting()));
self.addEventListener('activate', event => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const url = new URL(event.request.url);
    const isHome = [scope, scope + 'index.html'].includes(url.origin + url.pathname);
    const cached = await cache.match(isHome ? scope + 'index.html' : event.request);
    return cached || fetch(event.request);
  })());
});
