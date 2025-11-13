/**
 * Service Worker for Media Caching
 * Caches images and videos for offline use and faster loading
 */

const CACHE_NAME = 'xplurger-media-cache-v2'
const MAX_CACHE_SIZE = 100 * 1024 * 1024 // 100MB

// Install event - cache essential resources
self.addEventListener('install', (event) => {
  self.skipWaiting()
})

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME && name.startsWith('xplurger-media-cache'))
          .map((name) => caches.delete(name))
      )
    })
  )
  self.clients.claim()
})

// Fetch event - intercept network requests and serve from cache
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)
  
  // Only cache media files (images and videos)
  const isMediaRequest =
    event.request.destination === 'image' ||
    event.request.destination === 'video' ||
    url.pathname.match(/\.(jpg|jpeg|png|gif|webp|mp4|webm|ogg)$/i) ||
    url.hostname.includes('picsum.photos') ||
    url.hostname.includes('commondatastorage.googleapis.com')

  if (!isMediaRequest) {
    return // Let other requests go through normally
  }

  event.respondWith(
    caches.open(CACHE_NAME).then((cache) => {
      // Try to match by URL (more reliable than matching the request object)
      return cache.match(url.href).then((cachedResponse) => {
        if (cachedResponse) {
          // Serve from cache immediately
          return cachedResponse
        }

        // Not in cache, fetch from network
        return fetch(event.request, {
          mode: 'cors',
          credentials: 'omit',
        })
          .then((response) => {
            // Only cache successful responses (allow both 'basic' and 'cors' types)
            if (response && response.status === 200 && (response.type === 'basic' || response.type === 'cors')) {
              // Check content length before caching
              const contentLength = response.headers.get('content-length')
              if (contentLength) {
                const size = parseInt(contentLength, 10)
                if (size > MAX_CACHE_SIZE) {
                  // File too large, don't cache but return response
                  return response
                }
              }

              // Clone the response (response can only be read once)
              const responseToCache = response.clone()
              
              // Cache the response using URL as key
              cache.put(url.href, responseToCache).catch((error) => {
                console.warn('Failed to cache media:', url.href, error)
              })
            }
            return response
          })
          .catch((error) => {
            console.warn('Fetch failed for:', url.href, error)
            // Try to return cached version even if it's stale
            return cache.match(url.href).then((staleResponse) => {
              if (staleResponse) {
                return staleResponse
              }
              // Return error response if no cache available
              return new Response('Media unavailable', {
                status: 408,
                headers: { 'Content-Type': 'text/plain' },
              })
            })
          })
      })
    })
  )
})

// Message handler for cache management
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'CLEAR_CACHE') {
    event.waitUntil(
      caches.delete(CACHE_NAME).then(() => {
        event.ports[0].postMessage({ success: true })
      })
    )
  } else if (event.data && event.data.type === 'GET_CACHE_SIZE') {
    event.waitUntil(
      caches.open(CACHE_NAME).then((cache) => {
        return cache.keys().then((keys) => {
          let totalSize = 0
          const sizePromises = keys.map((key) => {
            return cache.match(key).then((response) => {
              if (response) {
                return response.blob().then((blob) => blob.size)
              }
              return 0
            })
          })
          return Promise.all(sizePromises).then((sizes) => {
            totalSize = sizes.reduce((sum, size) => sum + size, 0)
            event.ports[0].postMessage({ size: totalSize })
          })
        })
      })
    )
  }
})

