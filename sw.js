const CACHE_NAME = 'noor-al-quran-v2';

const APP_FILES = [
  './',
  './index.html',
  './profile.html',
  './prieres.html',
  './coran.html',
  './dhikr.html',
  './sunna.html',
  './calendrier.html',
  './qibla.html',
  './progres.html',
  './parametres.html',
  './inscription.html',
  './apprendre-priere.html',
  './apprendre-coran.html',
  './langues.json',
  './manifest.json',
  './theme.css',
  './theme.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './images/apprendre-priere.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key.startsWith('noor-al-quran-') && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(event.request).then(cached => {
      if (cached) return cached;

      return fetch(event.request).then(response => {
        if (response && response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy));
        }
        return response;
      });
    })
  );
});
