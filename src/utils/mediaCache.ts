/**
 * Media Cache Utility
 * Works with Service Worker for optimal caching
 * Service worker handles all caching automatically
 */

/**
 * Preload media in background (service worker will cache it)
 */
export const preloadMedia = (url: string): void => {
  if (!url) return
  
  // Convert HTTP to HTTPS
  const secureUrl = url.startsWith('http://') 
    ? url.replace('http://', 'https://')
    : url
  
  // Create a link element to preload
  const link = document.createElement('link')
  link.rel = 'prefetch'
  link.as = secureUrl.match(/\.(mp4|webm|ogg)$/i) ? 'video' : 'image'
  link.href = secureUrl
  document.head.appendChild(link)
  
  // Also fetch to trigger service worker caching
  fetch(secureUrl, { 
    method: 'GET',
    mode: 'cors',
    credentials: 'omit',
  }).catch(() => {
    // Ignore errors, service worker will handle it
  })
}

/**
 * Preload multiple media URLs
 */
export const preloadMediaBatch = (urls: string[]): void => {
  urls.forEach(url => preloadMedia(url))
}

/**
 * Preload next page media (for infinite scroll)
 */
export const preloadNextPageMedia = (mediaUrls: string[]): void => {
  // Use requestIdleCallback for non-blocking preload
  if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
      preloadMediaBatch(mediaUrls)
    }, { timeout: 2000 })
  } else {
    // Fallback for browsers without requestIdleCallback
    setTimeout(() => {
      preloadMediaBatch(mediaUrls)
    }, 100)
  }
}

/**
 * Get optimized image URL (adds size parameters for Picsum)
 * Also ensures HTTPS protocol for security
 */
export const getOptimizedImageUrl = (url: string, width?: number, height?: number): string => {
  if (!url) return url
  
  // Convert HTTP to HTTPS to avoid mixed content issues
  let secureUrl = url
  if (url.startsWith('http://')) {
    secureUrl = url.replace('http://', 'https://')
  }
  
  // Optimize Picsum Photos URLs
  if (secureUrl.includes('picsum.photos')) {
    try {
      const urlObj = new URL(secureUrl)
      if (width) urlObj.searchParams.set('w', width.toString())
      if (height) urlObj.searchParams.set('h', height.toString())
      // Add quality parameter if supported
      urlObj.searchParams.set('q', '80') // 80% quality for smaller file size
      return urlObj.toString()
    } catch (e) {
      // If URL parsing fails, return the secure URL as-is
      return secureUrl
    }
  }
  
  return secureUrl
}

/**
 * Get all URL variations for cache lookup
 */
function getUrlVariations(url: string): string[] {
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
  } catch (e) {
    // Invalid URL, just return original
  }
  
  // Remove duplicates
  return [...new Set(variations)]
}

/**
 * Check if media is likely cached (service worker handles this)
 * Checks multiple URL variations for better cache hit rate
 */
export const isMediaCached = async (url: string): Promise<boolean> => {
  if (!('caches' in window)) return false
  
  // Convert HTTP to HTTPS for cache lookup
  const secureUrl = url.startsWith('http://') 
    ? url.replace('http://', 'https://')
    : url
  
  try {
    const cache = await caches.open('xplurger-media-cache-v5')
    const variations = getUrlVariations(secureUrl)
    
    // Check all URL variations
    for (const variation of variations) {
      const response = await cache.match(variation)
      if (response) {
        return true
      }
    }
    
    return false
  } catch {
    return false
  }
}

