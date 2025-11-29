const CACHE_NAME = 'mi-mapa-v1.0.0';
const urlsToCache = [
  '/',
  '/index.html',
  '/styles/main.css',
  '/js/map.js',
  '/js/geocoding.js',
  '/js/routing.js',
  '/js/offline.js',
  '/js/app.js',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
  'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap'
];

// Instalar Service Worker
self.addEventListener('install', (event) => {
  console.log('Service Worker: Instalando...');
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('Service Worker: Cache abierto, guardando recursos...');
        return cache.addAll(urlsToCache.map(url => {
          return new Request(url, { mode: 'no-cors' });
        }));
      })
      .catch((error) => {
        console.error('Service Worker: Error cacheando recursos:', error);
      })
  );
  
  // Activar inmediatamente
  self.skipWaiting();
});

// Activar Service Worker
self.addEventListener('activate', (event) => {
  console.log('Service Worker: Activando...');
  
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('Service Worker: Eliminando cache antiguo:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  
  // Tomar control de todas las páginas inmediatamente
  self.clients.claim();
});

// Interceptar solicitudes de red
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  
  // Skip para solicitudes que no sean GET
  if (request.method !== 'GET') {
    return;
  }
  
  // Estrategia: Cache First para recursos estáticos
  if (isStaticResource(request)) {
    event.respondWith(
      caches.match(request)
        .then((cachedResponse) => {
          if (cachedResponse) {
            console.log('Service Worker: Sirviendo desde cache:', request.url);
            return cachedResponse;
          }
          
          // Si no está en cache, descargar y guardar
          return fetch(request)
            .then((response) => {
              // Verificar si la respuesta es válida
              if (!response || response.status !== 200 || response.type !== 'basic') {
                return response;
              }
              
              // Clonar respuesta para cache
              const responseToCache = response.clone();
              
              caches.open(CACHE_NAME)
                .then((cache) => {
                  cache.put(request, responseToCache);
                });
              
              return response;
            })
            .catch(() => {
              console.log('Service Worker: Error de red para:', request.url);
              // Aquí podrías devolver una página offline específica
              return caches.match('/');
            });
        })
    );
    return;
  }
  
  // Estrategia: Network First para APIs de mapas
  if (isMapAPI(request)) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          // Si la respuesta es exitosa, guardarla en cache
          if (response.ok) {
            const responseToCache = response.clone();
            caches.open(CACHE_NAME)
              .then((cache) => {
                cache.put(request, responseToCache);
              });
          }
          return response;
        })
        .catch(() => {
          // Si falla la red, intentar desde cache
          return caches.match(request)
            .then((cachedResponse) => {
              if (cachedResponse) {
                console.log('Service Worker: Sirviendo API desde cache:', request.url);
                return cachedResponse;
              }
              
              // Si no hay en cache, devolver respuesta de error
              return new Response(
                JSON.stringify({ 
                  error: 'Offline', 
                  message: 'Esta funcionalidad requiere conexión a internet' 
                }),
                {
                  status: 503,
                  statusText: 'Service Unavailable',
                  headers: { 'Content-Type': 'application/json' }
                }
              );
            });
        })
    );
    return;
  }
  
  // Para otras solicitudes, usar Network First
  event.respondWith(
    fetch(request)
      .catch(() => {
        return caches.match(request);
      })
  );
});

// Función para determinar si es recurso estático
function isStaticResource(request) {
  const url = new URL(request.url);
  
  // Recursos estáticos locales
  if (url.origin === self.location.origin) {
    return true;
  }
  
  // Fuentes de Google
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    return true;
  }
  
  // CDN de Leaflet
  if (url.hostname === 'unpkg.com') {
    return true;
  }
  
  return false;
}

// Función para determinar si es API de mapas
function isMapAPI(request) {
  const url = new URL(request.url);
  
  // APIs de mapas que deben tener cache
  const mapAPIs = [
    'tile.openstreetmap.org',
    'nominatim.openstreetmap.org',
    'router.project-osrm.org'
  ];
  
  return mapAPIs.some(api => url.hostname.includes(api));
}

// Manejar mensajes del cliente
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
  
  if (event.data && event.data.type === 'GET_VERSION') {
    event.ports[0].postMessage({ version: CACHE_NAME });
  }
});

// Manejar notificaciones push (opcional)
self.addEventListener('push', (event) => {
  console.log('Service Worker: Push recibido');
  
  const options = {
    body: event.data ? event.data.text() : 'Nueva notificación',
    icon: '/icons/icon-192x192.png',
    badge: '/icons/icon-72x72.png',
    vibrate: [100, 50, 100],
    data: {
      dateOfArrival: Date.now(),
      primaryKey: 1
    }
  };
  
  event.waitUntil(
    self.registration.showNotification('Mi Mapa Personal', options)
  );
});

// Manejar clics en notificaciones
self.addEventListener('notificationclick', (event) => {
  console.log('Service Worker: Click en notificación');
  
  event.notification.close();
  
  event.waitUntil(
    self.clients.openWindow('/')
  );
});

// Sincronización en background (opcional)
self.addEventListener('sync', (event) => {
  if (event.tag === 'background-sync') {
    console.log('Service Worker: Sincronización en background');
    event.waitUntil(doBackgroundSync());
  }
});

function doBackgroundSync() {
  // Aquí podrías sincronizar rutas guardadas con un servidor
  console.log('Realizando sincronización en background...');
  return Promise.resolve();
}

console.log('Service Worker: Cargado correctamente');