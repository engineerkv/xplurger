import { memo, useState, useEffect, useRef, forwardRef } from 'react'
import './index.css'

interface CachedVideoProps {
  src: string
  className?: string
  muted?: boolean
  loop?: boolean
  playsInline?: boolean
  autoPlay?: boolean
  controls?: boolean
  onLoad?: () => void
  onError?: () => void
  preload?: 'none' | 'metadata' | 'auto'
}

const CachedVideo = memo(
  forwardRef<HTMLVideoElement, CachedVideoProps>(
    (
      {
        src,
        className = '',
        muted = false,
        loop = false,
        playsInline = true,
        autoPlay = false,
        controls = false,
        preload = 'metadata',
        onLoad,
        onError,
      },
      ref
    ) => {
      const [isLoaded, setIsLoaded] = useState(false)
      const [hasError, setHasError] = useState(false)
      // If preload is 'metadata' or 'auto', load immediately (for carousel preloading)
      const [isInView, setIsInView] = useState(autoPlay || preload !== 'none')
      const videoRef = useRef<HTMLVideoElement>(null)
      const containerRef = useRef<HTMLDivElement>(null)

      // Combine refs
      useEffect(() => {
        if (typeof ref === 'function') {
          ref(videoRef.current)
        } else if (ref) {
          ref.current = videoRef.current
        }
      }, [ref])

      // Intersection Observer for lazy loading videos
      // Skip if autoPlay or preload is set (already loading)
      useEffect(() => {
        if (!containerRef.current || autoPlay || preload !== 'none') {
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
            rootMargin: '100px', // Start loading 100px before entering viewport
            threshold: 0.01,
          }
        )

        observer.observe(containerRef.current)

        return () => {
          observer.disconnect()
        }
      }, [autoPlay, preload])

      const handleLoadedData = () => {
        setIsLoaded(true)
        onLoad?.()
      }

      const handleError = () => {
        setHasError(true)
        onError?.()
      }

      // Convert HTTP to HTTPS for video sources
      const secureSrc = src.startsWith('http://') 
        ? src.replace('http://', 'https://')
        : src

      if (hasError) {
        return (
          <div className={`cached-video-error ${className}`} ref={containerRef}>
            <span>⚠️</span>
          </div>
        )
      }

      return (
        <div className={`cached-video-container ${className}`} ref={containerRef}>
          {!isLoaded && isInView && (
            <div className="cached-video-placeholder">
              <div className="cached-video-skeleton" />
            </div>
          )}
          {isInView && (
            <video
              ref={videoRef}
              src={secureSrc}
              className={`cached-video ${className} ${isLoaded ? 'loaded' : ''}`}
              muted={muted}
              loop={loop}
              playsInline={playsInline}
              autoPlay={autoPlay}
              controls={controls}
              preload={preload}
              crossOrigin="anonymous"
              onLoadedData={handleLoadedData}
              onError={handleError}
            />
          )}
        </div>
      )
    }
  )
)

CachedVideo.displayName = 'CachedVideo'

export default CachedVideo

