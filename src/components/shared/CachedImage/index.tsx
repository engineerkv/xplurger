import { memo, useState, useEffect, useRef } from 'react'
import { getOptimizedImageUrl } from '../../../utils/mediaCache'
import './index.css'

interface CachedImageProps {
  src: string
  alt: string
  className?: string
  width?: number
  height?: number
  onLoad?: () => void
  onError?: () => void
  priority?: boolean // If true, loads immediately without lazy loading
}

const CachedImage = memo(({ 
  src, 
  alt, 
  className = '', 
  width,
  height,
  onLoad, 
  onError,
  priority = false 
}: CachedImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)
  const [isInView, setIsInView] = useState(priority)
  const imgRef = useRef<HTMLImageElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const observerRef = useRef<IntersectionObserver | null>(null)
  const previousSrcRef = useRef<string>('')

  // Optimize image URL
  const optimizedSrc = getOptimizedImageUrl(src, width, height)

  // Reset state only when src actually changes
  useEffect(() => {
    if (previousSrcRef.current !== optimizedSrc) {
      previousSrcRef.current = optimizedSrc
      setIsLoaded(false)
      setHasError(false)
    }
  }, [optimizedSrc])

  // Check if image is already loaded from cache when img element is ready
  useEffect(() => {
    if (!isInView || !optimizedSrc) return
    
    // Use a small delay to ensure img element is in DOM
    const checkImage = () => {
      const img = imgRef.current
      if (!img) return
      
      // Check if image is already complete (loaded from cache)
      if (img.complete && img.naturalWidth > 0) {
        setIsLoaded(true)
        setHasError(false)
        onLoad?.()
        return
      }
      
      // If image has src but not complete, wait for load event
      // The onLoad handler will set isLoaded
    }
    
    // Check immediately
    checkImage()
    
    // Also check after a tiny delay (for images loading from cache)
    const timeoutId = setTimeout(checkImage, 10)
    
    return () => clearTimeout(timeoutId)
  }, [isInView, optimizedSrc, onLoad])

  // Helper to determine if crossOrigin is needed
  const needsCrossOrigin = (url: string) => {
    return url.startsWith('http://') || url.startsWith('https://')
  }

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (priority || !containerRef.current) {
      setIsInView(true)
      return
    }

    // Cleanup previous observer
    if (observerRef.current) {
      observerRef.current.disconnect()
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true)
            observerRef.current?.disconnect()
          }
        })
      },
      {
        rootMargin: '50px', // Start loading 50px before entering viewport
        threshold: 0.01,
      }
    )

    observerRef.current.observe(containerRef.current)

    return () => {
      observerRef.current?.disconnect()
    }
  }, [priority])

  // Handle image load
  const handleLoad = () => {
    setIsLoaded(true)
    setHasError(false)
    onLoad?.()
  }

  // Handle image error
  const handleError = () => {
    setHasError(true)
    onError?.()
  }

  if (hasError) {
    return (
      <div className={`cached-image-error ${className}`} ref={containerRef}>
        <span>⚠️</span>
      </div>
    )
  }

  return (
    <div className={`cached-image-container ${className}`} ref={containerRef}>
      {!isLoaded && isInView && (
        <div className="cached-image-placeholder">
          <div className="cached-image-skeleton" />
        </div>
      )}
      {isInView && (
        <img
          ref={imgRef}
          src={optimizedSrc}
          alt={alt}
          width={width}
          height={height}
          className={`cached-image ${className} ${isLoaded ? 'loaded' : ''}`}
          onLoad={handleLoad}
          onError={handleError}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          crossOrigin={needsCrossOrigin(optimizedSrc) ? 'anonymous' : undefined}
        />
      )}
    </div>
  )
})

CachedImage.displayName = 'CachedImage'

export default CachedImage
