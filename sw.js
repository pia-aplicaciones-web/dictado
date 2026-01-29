// Estrategia: Cache First
const CACHE_NAME = 'dictapro-cache-v6'; // Importante: Incrementar la versión si se modifican los archivos a cachear.
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json',
  'https://i.ibb.co/hL4B91g/dictapro-square-01-classic.png' // Icono principal de la app
];

// Evento 'install': Se dispara cuando el Service Worker se instala.
// Aquí es donde pre-cacheamos los archivos fundamentales de la aplicación.
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Service Worker: Cache abierta y assets del shell añadidos.');
        return cache.addAll(urlsToCache);
      })
  );
});

// Evento 'activate': Se dispara después de la instalación.
// Es el lugar ideal para limpiar cachés de versiones anteriores.
self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            console.log('Service Worker: Borrando caché antigua:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

// Evento 'fetch': Se dispara cada vez que la aplicación realiza una petición de red.
// Aquí interceptamos la petición y decidimos si servir desde la caché o desde la red.
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(cachedResponse => {
        // 1. Si la petición ya está en la caché, la devolvemos inmediatamente.
        if (cachedResponse) {
          return cachedResponse;
        }

        // 2. Si no está en la caché, realizamos la petición a la red.
        return fetch(event.request).then(
          networkResponse => {
            // Si la respuesta de la red es válida, la clonamos y la guardamos en la caché para futuras peticiones.
            if (networkResponse && networkResponse.status === 200) {
              const responseToCache = networkResponse.clone();
              caches.open(CACHE_NAME)
                .then(cache => {
                  cache.put(event.request, responseToCache);
                });
            }
            return networkResponse;
          }
        );
      })
  );
});