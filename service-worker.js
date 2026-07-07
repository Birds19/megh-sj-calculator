// MEGH SJ - Ultimate Calculator — Service Worker
// Enables offline use once this app is hosted on HTTPS (or localhost).
// NOTE: Service workers cannot register when this file is opened directly
// via file:// — a browser security restriction, not a bug in this code.

const CACHE_NAME = 'megh-sj-ultimate-calc-v1';
const ASSETS_TO_CACHE = [
  './megh-sj-ultimate-calc.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => cached || fetch(event.request))
  );
});
