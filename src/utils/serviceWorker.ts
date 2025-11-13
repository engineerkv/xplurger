/**
 * Service Worker Registration and Management
 * Handles service worker lifecycle and cache management
 */

const isLocalhost = Boolean(
  window.location.hostname === 'localhost' ||
    window.location.hostname === '[::1]' ||
    window.location.hostname.match(/^127(?:\.(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)){3}$/)
)

const IS_DEVELOPMENT = import.meta.env.DEV

/**
 * Register service worker for media caching
 */
export function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) {
    if (IS_DEVELOPMENT) {
      console.warn('Service Workers are not supported in this browser')
    }
    return
  }

  const publicUrl = new URL(import.meta.env.BASE_URL, window.location.href)
  if (publicUrl.origin !== window.location.origin) {
    // Service worker won't work if PUBLIC_URL is on a different origin
    if (IS_DEVELOPMENT) {
      console.warn('Service worker cannot be registered on different origin')
    }
    return
  }

  window.addEventListener('load', () => {
    const swUrl = `${import.meta.env.BASE_URL}sw.js`

    if (isLocalhost) {
      // Check if service worker still exists on localhost
      checkValidServiceWorker(swUrl)
    } else {
      // Register service worker in production
      registerValidSW(swUrl)
    }
  })
}

/**
 * Register a valid service worker
 */
function registerValidSW(swUrl: string) {
  navigator.serviceWorker
    .register(swUrl, { scope: '/' })
    .then((registration) => {
      if (IS_DEVELOPMENT) {
        console.log('Service Worker registered successfully:', registration.scope)
      }

      // Handle updates
      registration.onupdatefound = () => {
        const installingWorker = registration.installing
        if (installingWorker == null) {
          return
        }

        installingWorker.onstatechange = () => {
          if (installingWorker.state === 'installed') {
            if (navigator.serviceWorker.controller) {
              // New content available
              if (IS_DEVELOPMENT) {
                console.log('New service worker available. Refresh to update.')
              }
            } else {
              // Content cached for offline use
              if (IS_DEVELOPMENT) {
                console.log('Service Worker installed and ready.')
              }
            }
          }
        }
      }

      // Check for updates periodically
      setInterval(() => {
        registration.update()
      }, 60 * 60 * 1000) // Check every hour
    })
    .catch((error) => {
      console.error('Error during service worker registration:', error)
    })
}

/**
 * Check if service worker file exists (for localhost)
 */
function checkValidServiceWorker(swUrl: string) {
  fetch(swUrl, {
    headers: { 'Service-Worker': 'script' },
  })
    .then((response) => {
      const contentType = response.headers.get('content-type')
      if (
        response.status === 404 ||
        (contentType != null && contentType.indexOf('javascript') === -1)
      ) {
        // Service worker file not found or invalid
        navigator.serviceWorker.ready.then((registration) => {
          registration.unregister().then(() => {
            window.location.reload()
          })
        })
      } else {
        // Service worker file is valid, register it
        registerValidSW(swUrl)
      }
    })
    .catch(() => {
      if (IS_DEVELOPMENT) {
        console.log('No internet connection. App is running in offline mode.')
      }
    })
}

/**
 * Unregister service worker
 */
export function unregisterServiceWorker() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.ready
      .then((registration) => {
        registration.unregister()
      })
      .catch((error) => {
        console.error('Error unregistering service worker:', error)
      })
  }
}

/**
 * Send message to service worker
 */
function sendMessageToSW(message: any): Promise<any> {
  return new Promise((resolve, reject) => {
    if (!('serviceWorker' in navigator) || !navigator.serviceWorker.controller) {
      reject(new Error('Service worker not available'))
      return
    }

    const messageChannel = new MessageChannel()
    
    // Set timeout for message response
    const timeout = setTimeout(() => {
      reject(new Error('Service worker message timeout'))
    }, 5000) // 5 second timeout
    
    messageChannel.port1.onmessage = (event) => {
      clearTimeout(timeout)
      if (event.data.error) {
        reject(new Error(event.data.error))
      } else {
        resolve(event.data)
      }
    }

    try {
      navigator.serviceWorker.controller.postMessage(message, [messageChannel.port2])
    } catch (error) {
      clearTimeout(timeout)
      reject(error)
    }
  })
}

/**
 * Clear media cache via service worker
 */
export function clearMediaCache(): Promise<boolean> {
  return sendMessageToSW({ type: 'CLEAR_CACHE' })
    .then((data) => data.success || false)
    .catch(() => false)
}

/**
 * Get cache size via service worker
 */
export function getCacheSize(): Promise<{ size: number; count: number }> {
  return sendMessageToSW({ type: 'GET_CACHE_SIZE' })
    .then((data) => ({
      size: data.size || 0,
      count: data.count || 0,
    }))
    .catch(() => ({ size: 0, count: 0 }))
}

/**
 * Cleanup expired cache entries
 */
export function cleanupExpiredCache(): Promise<boolean> {
  return sendMessageToSW({ type: 'CLEANUP_CACHE' })
    .then((data) => data.success || false)
    .catch(() => false)
}

/**
 * Check if service worker is active
 */
export function isServiceWorkerActive(): boolean {
  return 'serviceWorker' in navigator && !!navigator.serviceWorker.controller
}
