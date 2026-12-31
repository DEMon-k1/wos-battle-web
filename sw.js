const scope = self.registration.scope;
const cacheName = 'wos-pwa:' + scope + ':998afc9c33282776';
const index = new URL('index.html', scope).href;
// Static hosts may redirect index.html to the directory URL. Cache the
// directory response directly so offline navigations can use it.
const assets = new Set(["index.html","app.js","engine-worker.js","engine.mjs","engine.wasm","icon.png","manifest.webmanifest","pwa.css","styles.css","material.css","library.css","history.css","battle.css"].map(path => new URL(path === 'index.html' ? './' : path, scope).href));

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll([...assets].map(url =>
    new Request(url, { cache: 'reload' })))));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('wos-pwa:' + scope + ':') && key !== cacheName)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  url.search = '';
  const asset = event.request.mode === 'navigate' && url.href === index
    ? scope
    : url.href;
  if (!assets.has(asset)) return;
  event.respondWith(caches.open(cacheName).then(async cache => {
    return (await cache.match(asset)) ?? fetch(event.request);
  }));
});
