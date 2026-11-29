const CACHE_NAME = 'study-hub-v6';
const APP_SHELL = [
  '/',
  '/index.html',
  '/dashboard.html',
  '/quiz.html',
  '/solutions.html',
  '/admin.html',
  '/assets/css/main.css',
  '/assets/js/auth.js',
  '/assets/js/dashboard.js',
  '/assets/js/engine.js',
  '/data/users.json',
  '/manifest.webmanifest'
];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      );
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', (e) => {
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request).catch(() => caches.match('/dashboard.html'))
    );
    return;
  }

  e.respondWith(
    caches.match(e.request).then((response) => {
      return response || fetch(e.request).then((fetchRes) => {
        if (e.request.url.includes('/data/') || e.request.destination === 'image') {
          const cacheCopy = fetchRes.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, cacheCopy));
        }
        return fetchRes;
      });
    })
  );
});
