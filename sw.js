
const CACHE_NAME = 'tiacelia-v1';
const ASSETS = [
  '/',
  '/index.html',
  'https://fonts.googleapis.com/icon?family=Material+Icons&display=block'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS);
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
