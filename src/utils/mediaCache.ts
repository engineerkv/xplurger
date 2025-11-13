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
  
  // Create a link element to preload
  const link = document.createElement('link')
  link.rel = 'prefetch'
  link.as = url.match(/\.(mp4|webm|ogg)$/i) ? 'video' : 'image'
  link.href = url
  document.head.appendChild(link)
  
  // Also fetch to trigger service worker caching
  fetch(url, { method: 'HEAD' }).catch(() => {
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
 */
export const getOptimizedImageUrl = (url: string, width?: number, height?: number): string => {
  if (!url) return url
  
  // Optimize Picsum Photos URLs
  if (url.includes('picsum.photos')) {
    const urlObj = new URL(url)
    if (width) urlObj.searchParams.set('w', width.toString())
    if (height) urlObj.searchParams.set('h', height.toString())
    // Add quality parameter if supported
    urlObj.searchParams.set('q', '80') // 80% quality for smaller file size
    return urlObj.toString()
  }
  
  return url
}

/**
 * Check if media is likely cached (service worker handles this)
 */
export const isMediaCached = async (url: string): Promise<boolean> => {
  if (!('caches' in window)) return false
  
  try {
    const cache = await caches.open('xplurger-media-cache-v2')
    const response = await cache.match(url)
    return !!response
  } catch {
    return false
  }
}

