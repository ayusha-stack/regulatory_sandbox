/* NRB Regulatory Sandbox - Service Worker */
const CACHE_NAME = 'nrb-sandbox-v1';
const urlsToCache = [
  './',
  './index.html',
  './about.html',
  './framework.html',
  './policies.html',
  './statistics.html',
  './knowledge.html',
  './events.html',
  './apply.html',
  './assets/style.css',
  './assets/shared.js',
  './assets/dynamic.js',
  './assets/logo.png',
  'https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;1,9..40,400&display=swap',
  'https://cdnjs.cloudflare.com/ajax/libs/Chart.js/4.4.1/chart.umd.min.js'
];

// Install event - cache files
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
      .then(() => self.skipWaiting())
  );
});

// Activate event - clean up old caches
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheName !== CACHE_NAME) {
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', event => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Return cached version if available
        if (response) {
          return response;
        }

        return fetch(event.request).then(response => {
          // Don't cache non-successful responses
          if (!response || response.status !== 200 || response.type === 'error') {
            return response;
          }

          // Clone the response
          const responseToCache = response.clone();

          // Cache successful responses (except external APIs)
          if (event.request.url.includes(self.location.origin)) {
            caches.open(CACHE_NAME).then(cache => {
              cache.put(event.request, responseToCache);
            });
          }

          return response;
        });
      })
      .catch(() => {
        // Return offline page or cached response on network error
        return caches.match('./index.html');
      })
  );
});

// Background sync for form submissions
self.addEventListener('sync', event => {
  if (event.tag === 'sync-form') {
    event.waitUntil(
      // Attempt to sync data when connection is restored
      fetch('/api/sync', {
        method: 'POST',
        body: JSON.stringify({}),
        headers: { 'Content-Type': 'application/json' }
      }).catch(() => {
        // Failed - will retry
        console.log('Form sync failed, will retry');
      })
    );
  }
});

// Push notifications support
self.addEventListener('push', event => {
  const options = {
    body: event.data ? event.data.text() : 'NRB Sandbox notification',
    icon: './assets/logo.png',
    badge: './assets/logo.png',
    vibrate: [100, 50, 100],
    tag: 'nrb-notification',
    requireInteraction: false
  };

  event.waitUntil(
    self.registration.showNotification('NRB Regulatory Sandbox', options)
  );
});

// Notification click handling
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window' }).then(clientList => {
      // If window exists, focus it
      for (let i = 0; i < clientList.length; i++) {
        if (clientList[i].url === '/' && 'focus' in clientList[i]) {
          return clientList[i].focus();
        }
      }
      // Otherwise open new window
      if (clients.openWindow) {
        return clients.openWindow('./index.html');
      }
    })
  );
});
