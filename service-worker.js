const CACHE_NAME = 'gym-tracker-pro-cache-v1';
const urlsToCache = [
  '.', // Esto representa el index.html
  'manifest.json'
  // No necesitamos cachear las librerías externas (Tailwind, FontAwesome)
  // ya que la app funcionará desde el caché una vez instalada.
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Cache abierto');
        return cache.addAll(urlsToCache);
      })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Si la respuesta está en el caché, la retornamos.
        // Si no, intentamos obtenerla de la red.
        return response || fetch(event.request);
      })
  );
});
