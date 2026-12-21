const CACHE = 'goblin-hunt-ee43b17c75e9';
const FILES = ["./","assets/index-BCsOD1Fx.js","assets/index-CWSFRPUc.css","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png","index.html","manifest.webmanifest","pictures/dragon.jpg","pictures/scout.jpg","pictures/toad.jpg","pictures/wagon.jpg"];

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
