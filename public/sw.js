/**
 * Service Worker for Media Caching
 * Caches images and videos for offline use and faster loading
 * Uses Cache-First strategy for optimal performance
 */

const CACHE_NAME = 'xplurger-media-cache-v5'
const MAX_CACHE_SIZE = 100 * 1024 * 1024 // 100MB
const MAX_CACHE_AGE = 7 * 24 * 60 * 60 * 1000 // 7 days in milliseconds
const IS_DEVELOPMENT = false // Set to true for development logging

// Helper function for conditional logging
const log = (...args) => {
  if (IS_DEVELOPMENT) {
    console.log('[SW]', ...args)
  }
}

const warn = (...args) => {
  console.warn('[SW]', ...args)
}

// Install event - cache essential resources
self.addEventListener('install', (event) => {
  log('Service Worker installing...')
  // Force activation immediately
  self.skipWaiting()
})

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  log('Service Worker activating...')
  event.waitUntil(
    Promise.all([
      // Clean up old caches
      caches.keys().then((cacheNames) => {
        log('Found caches:', cacheNames)
        return Promise.all(
          cacheNames
            .filter((name) => name !== CACHE_NAME && name.startsWith('xplurger-media-cache'))
            .map((name) => {
              log('Deleting old cache:', name)
              return caches.delete(name)
            })
        )
      }),
      // Claim clients immediately
      self.clients.claim(),
      // Clean up expired cache entries
      cleanupExpiredCache(),
    ]).then(() => {
      log('Service Worker activated and ready')
    })
  )
})

// Clean up expired cache entries
async function cleanupExpiredCache() {
  try {
    const cache = await caches.open(CACHE_NAME)
    const keys = await cache.keys()
    const now = Date.now()
    
    const cleanupPromises = keys.map(async (request) => {
      const response = await cache.match(request)
      if (response) {
        const dateHeader = response.headers.get('date')
        if (dateHeader) {
          const cacheDate = new Date(dateHeader).getTime()
          const age = now - cacheDate
          if (age > MAX_CACHE_AGE) {
            log('Removing expired cache entry:', request.url)
            return cache.delete(request)
          }
        }
      }
      return Promise.resolve()
    })
    
    await Promise.all(cleanupPromises)
  } catch (error) {
    warn('Error cleaning up expired cache:', error)
  }
}

// Get all URL variations for a given URL
function getUrlVariations(url) {
  const variations = [url]
  
  try {
    const urlObj = new URL(url)
    
    // Add HTTPS version if it's HTTP
    if (url.startsWith('http://')) {
      variations.push(url.replace('http://', 'https://'))
    }
    
    // Add version without query params
    if (urlObj.search) {
      urlObj.search = ''
      variations.push(urlObj.toString())
    }
    
    // Add version without query params and with HTTPS
    if (url.startsWith('http://') && urlObj.search === '') {
      const httpsUrl = url.replace('http://', 'https://')
      const httpsUrlObj = new URL(httpsUrl)
      httpsUrlObj.search = ''
      variations.push(httpsUrlObj.toString())
    }
  } catch (e) {
    // Invalid URL, just return original
  }
  
  // Remove duplicates
  return [...new Set(variations)]
}

// Check if request is for media
function isMediaRequest(request, url) {
  return (
    request.destination === 'image' ||
    request.destination === 'video' ||
    url.pathname.match(/\.(jpg|jpeg|png|gif|webp|svg|mp4|webm|ogg|mov)$/i) ||
    url.hostname.includes('picsum.photos') ||
    url.hostname.includes('interactive-examples.mdn.mozilla.net') ||
    url.hostname.includes('mdn.mozilla.net') ||
    url.hostname.includes('cdn.pixabay.com') ||
    url.hostname.includes('pixabay.com')
  )
}

// Convert HTTP to HTTPS for external resources
function ensureSecureUrl(url) {
  if (url.startsWith('http://') && (
    url.includes('picsum.photos') ||
    url.includes('interactive-examples.mdn.mozilla.net') ||
    url.includes('mdn.mozilla.net') ||
    url.includes('cdn.pixabay.com') ||
    url.includes('pixabay.com')
  )) {
    return url.replace('http://', 'https://')
  }
  return url
}

// Find cached response by checking all URL variations
// Optimized: Try exact match first, then variations, use ignoreSearch for faster lookup
async function findInCache(cache, url) {
  // First, try exact match (fastest)
  try {
    const exactMatch = await cache.match(url)
    if (exactMatch) {
      return exactMatch
    }
  } catch (e) {
    // Continue to variations
  }
  
  // Try with ignoreSearch option (faster than checking all variations manually)
  try {
    const matchWithoutQuery = await cache.match(url, { ignoreSearch: true })
    if (matchWithoutQuery) {
      return matchWithoutQuery
    }
  } catch (e) {
    // Continue to variations
  }
  
  // Fallback: check URL variations (only if above failed)
  const variations = getUrlVariations(url)
  for (const variation of variations) {
    if (variation === url) continue // Already checked
    
    try {
      const cached = await cache.match(variation)
      if (cached) {
        return cached
      }
    } catch (e) {
      // Continue to next variation
    }
  }
  
  return null
}

// Cache response with all URL variations
// Optimized: Cache exact URL first, then variations in background
async function cacheResponse(cache, response, url) {
  if (!response || !response.ok) return
  
  // Check if response is cacheable
  if (response.type === 'opaque' || response.type === 'opaqueredirect') {
    return // Can't cache opaque responses
  }
  
  // Check content length
  const contentLength = response.headers.get('content-length')
  if (contentLength) {
    const size = parseInt(contentLength, 10)
    if (size > MAX_CACHE_SIZE) {
      return // File too large
    }
  }
  
  // Clone response once for caching
  const responseToCache = response.clone()
  
  // Cache exact URL first (most important)
  try {
    await cache.put(url, responseToCache.clone())
  } catch (error) {
    warn('Failed to cache exact URL:', url, error)
  }
  
  // Cache variations in background (don't block)
  const variations = getUrlVariations(url).filter(v => v !== url)
  if (variations.length > 0) {
    // Use a single clone for all variations to save memory
    const variationResponse = responseToCache.clone()
    
    // Cache variations in parallel but don't wait
    Promise.all(
      variations.map(async (variation) => {
        try {
          await cache.put(variation, variationResponse.clone())
        } catch (error) {
          // Ignore individual variation errors
        }
      })
    ).catch(() => {
      // Ignore errors
    })
  }
}

// Message handler for cache management
self.addEventListener('message', (event) => {
  if (!event.data || !event.data.type) return
  
  switch (event.data.type) {
    case 'SKIP_WAITING':
      self.skipWaiting()
      break
      
    case 'CLEAR_CACHE':
      event.waitUntil(
        caches.delete(CACHE_NAME).then(() => {
          if (event.ports && event.ports[0]) {
            event.ports[0].postMessage({ success: true })
          }
        }).catch((error) => {
          warn('Error clearing cache:', error)
          if (event.ports && event.ports[0]) {
            event.ports[0].postMessage({ success: false, error: error.message })
          }
        })
      )
      break
      
    case 'GET_CACHE_SIZE':
      event.waitUntil(
        caches.open(CACHE_NAME).then(async (cache) => {
          try {
            const keys = await cache.keys()
            let totalSize = 0
            
            const sizePromises = keys.map(async (key) => {
              try {
                const response = await cache.match(key)
                if (response) {
                  const blob = await response.blob()
                  return blob.size
                }
              } catch (e) {
                // Ignore errors
              }
              return 0
            })
            
            const sizes = await Promise.all(sizePromises)
            totalSize = sizes.reduce((sum, size) => sum + size, 0)
            
            if (event.ports && event.ports[0]) {
              event.ports[0].postMessage({ size: totalSize, count: keys.length })
            }
          } catch (error) {
            warn('Error getting cache size:', error)
            if (event.ports && event.ports[0]) {
              event.ports[0].postMessage({ size: 0, count: 0, error: error.message })
            }
          }
        })
      )
      break
      
    case 'CLEANUP_CACHE':
      event.waitUntil(
        cleanupExpiredCache().then(() => {
          if (event.ports && event.ports[0]) {
            event.ports[0].postMessage({ success: true })
          }
        })
      )
      break
  }
})

// Cache instance - keep it open for faster access
let cacheInstance = null

// Pre-open cache for faster access
async function getCache() {
  if (!cacheInstance) {
    cacheInstance = await caches.open(CACHE_NAME)
  }
  return cacheInstance
}

// Fetch event - intercept network requests and serve from cache
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url)
  
  // Only handle media requests
  if (!isMediaRequest(event.request, url)) {
    return // Let other requests go through normally
  }
  
  // Convert HTTP to HTTPS
  const secureUrl = ensureSecureUrl(event.request.url)
  
  // Use async function directly for better performance
  event.respondWith((async () => {
    const cache = await getCache()
    
    // Strategy: Cache First, then Network
    // This ensures cached images are served immediately
    
    // Try to find in cache (optimized lookup)
    const cachedResponse = await findInCache(cache, secureUrl)
    if (cachedResponse) {
      return cachedResponse
    }
    
    // Not in cache, fetch from network
    log('Cache miss, fetching from network:', secureUrl)
    
    try {
      const fetchRequest = secureUrl !== event.request.url
        ? new Request(secureUrl, {
            method: 'GET',
            mode: 'cors',
            credentials: 'omit',
          })
        : new Request(event.request, {
            method: 'GET',
            mode: 'cors',
            credentials: 'omit',
          })
      
      const response = await fetch(fetchRequest)
      
      // Cache successful responses (don't await - cache in background)
      if (response && response.ok) {
        // Cache in background without blocking response
        cacheResponse(cache, response, secureUrl).catch(() => {
          // Ignore caching errors
        })
      }
      
      return response
    } catch (error) {
      warn('Fetch failed:', secureUrl, error)
      
      // Try to return cached version even if it's stale
      const staleResponse = await findInCache(cache, secureUrl)
      if (staleResponse) {
        log('Returning stale cache:', secureUrl)
        return staleResponse
      }
      
      // Return error response if no cache available
      return new Response('Media unavailable', {
        status: 408,
        headers: { 'Content-Type': 'text/plain' },
      })
    }
  })())
})
