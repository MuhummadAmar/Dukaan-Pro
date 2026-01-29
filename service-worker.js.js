const CACHE_NAME = 'dukaan-pro-v1';
const ASSETS_TO_CACHE = [
  './',
  'index.html',
  'https://cdn.tailwindcss.com'
];

// انسٹالیشن کے وقت ضروری فائلیں کیشے (Cache) میں ڈالنا
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    })
  );
  self.skipWaiting();
});

// پرانے کیشے کو صاف کرنا
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
});

// نیٹ ورک نہ ہونے پر کیشے سے فائلیں دکھانا
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});