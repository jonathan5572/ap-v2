// generated
const PREFIX = 'playground-v2/' + self.registration.scope + '#';
const CACHE = PREFIX + '5eaa24d578';
const URLS = ["./","./apple-touch-icon.png","./assets/fredoka-latin-700-normal-BOIZVyIN.woff2","./assets/fredoka-latin-700-normal-C8FeHd3X.woff","./assets/index-B2sCW9oo.js","./assets/index-B600s0Ti.css","./assets/kitchen-DWD6CsXi.webp","./assets/meadow-UAUW28Gt.webp","./assets/room-B6D3J30C.webp","./assets/sea-D3eZqAa6.webp","./assets/workshop-dysAxoHX.webp","./covers/bubbles.webp","./covers/coloring.webp","./covers/colors.webp","./covers/dollhouse.webp","./covers/draw.webp","./covers/fishing.webp","./covers/fling.webp","./covers/garage.webp","./covers/garden.webp","./covers/hide.webp","./covers/kitchen.webp","./covers/logic.webp","./covers/machines.webp","./covers/marbles.webp","./covers/memory.webp","./covers/music.webp","./covers/parking.webp","./covers/pattern.webp","./covers/people.webp","./covers/plane.webp","./covers/racing.webp","./covers/rocket.webp","./covers/sand.webp","./covers/shapes.webp","./covers/sizes.webp","./covers/tower.webp","./covers/tracks.webp","./covers/tractor.webp","./friends/0.webp","./friends/1.webp","./friends/10.webp","./friends/11.webp","./friends/12.webp","./friends/13.webp","./friends/14.webp","./friends/15.webp","./friends/2.webp","./friends/3.webp","./friends/4.webp","./friends/5.webp","./friends/6.webp","./friends/7.webp","./friends/8.webp","./friends/9.webp","./icon-192.png","./icon-512.png","./index.html","./manifest.webmanifest","./third-party-licenses.txt"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(URLS.map(url => new Request(url, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE)
    .map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => {
  if (e.data !== 'check-cache') return;
  e.waitUntil(caches.open(CACHE).then(async cache => {
    const keys = new Set((await cache.keys()).map(req => req.url));
    e.ports[0].postMessage(URLS.every(url => keys.has(new URL(url, self.location.href).href)));
  }).catch(() => e.ports[0].postMessage(false)));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    if (req.mode === 'navigate') {
      const index = await cache.match('./index.html');
      if (index) return index;
    }
    return fetch(req);
  }));
});
