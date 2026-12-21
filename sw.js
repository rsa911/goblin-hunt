const CACHE = 'goblin-hunt-7078f297db0d';
const FILES = ["./","assets/index-BsTXoou_.js","assets/index-Bt-peA_G.css","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","index.html","manifest.webmanifest","pictures/scout.jpg"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      // 'reload' skips the HTTP cache so a new version never precaches stale files.
      .then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k.startsWith('goblin-hunt-') && k !== CACHE).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const hit = await cache.match(event.request, { ignoreSearch: true, ignoreVary: true });
      if (hit) return hit;
      if (event.request.mode === 'navigate') {
        const page = await cache.match('./', { ignoreVary: true });
        if (page) return page;
      }
      return fetch(event.request);
    }),
  );
});
