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

  // Optimize image URL
  const optimizedSrc = getOptimizedImageUrl(src, width, height)

  // Intersection Observer for lazy loading
  useEffect(() => {
    if (priority || !containerRef.current) {
      setIsInView(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true)
            observer.disconnect()
          }
        })
      },
      {
        rootMargin: '50px', // Start loading 50px before entering viewport
        threshold: 0.01,
      }
    )

    observer.observe(containerRef.current)

    return () => {
      observer.disconnect()
    }
  }, [priority])

  // Preload image when in view
  useEffect(() => {
    if (!isInView || !optimizedSrc) return

    // Service worker will cache it automatically
    const img = new Image()
    img.onload = () => {
      setIsLoaded(true)
      onLoad?.()
    }
    img.onerror = () => {
      setHasError(true)
      onError?.()
    }
    img.src = optimizedSrc
  }, [isInView, optimizedSrc, onLoad, onError])

  const handleLoad = () => {
    setIsLoaded(true)
    onLoad?.()
  }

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
        />
      )}
    </div>
  )
})

CachedImage.displayName = 'CachedImage'

export default CachedImage

