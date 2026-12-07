
const CACHE = 'predator-v1';

// Website files save
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      cache.addAll(['/', '/index.html'])
    )
  );
  self.skipWaiting();
});

// Service Worker activate 
self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// Online files cache , offline cache show
self.addEventListener('fetch', (event) => {
  const request = event.request;

  if (request.method !== 'GET' ||
    new URL(request.url).origin !== self.location.origin) return;

  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) =>
            cache.put(request, copy)
          );
        }
        return response;
      })
      .catch(async () => {
        const saved = await caches.match(request);
        if (saved) return saved;

        if (request.mode === 'navigate') {
          return caches.match('/index.html');
        }

        return Response.error();
      })
  );
});
