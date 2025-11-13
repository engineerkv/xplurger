import { useState, useEffect, useRef, memo } from 'react'
import './index.css'

interface LazyImageProps {
  src: string
  alt: string
  className?: string
}

const LazyImage = memo(({ src, alt, className = '' }: LazyImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)
  const imgRef = useRef<HTMLImageElement>(null)

  useEffect(() => {
    if (!src) {
      setHasError(true)
      return
    }

    const img = new Image()
    img.onload = () => setIsLoaded(true)
    img.onerror = () => setHasError(true)
    img.src = src
  }, [src])

  if (hasError) {
    return (
      <div className={`lazy-image-error ${className}`}>
        <span>⚠️</span>
      </div>
    )
  }

  return (
    <div className={`lazy-image-container ${className}`}>
      {!isLoaded && (
        <div className="lazy-image-placeholder">
          <div className="lazy-image-skeleton" />
        </div>
      )}
      {isLoaded && <img ref={imgRef} src={src} alt={alt} className={`lazy-image ${className}`} />}
    </div>
  )
})

LazyImage.displayName = 'LazyImage'

export default LazyImage

