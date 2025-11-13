/**
 * Image editing utilities for crop, rotate, filters, and adjustments
 */

export interface ImageEditState {
  crop: {
    x: number
    y: number
    width: number
    height: number
  }
  rotation: number
  scale: number
  filter: string
  adjustments: {
    brightness: number
    contrast: number
    fade: number
    saturation: number
    temperature: number
    vignette: number
  }
}

const defaultEditState: ImageEditState = {
  crop: { x: 0, y: 0, width: 100, height: 100 },
  rotation: 0,
  scale: 1,
  filter: 'original',
  adjustments: {
    brightness: 0,
    contrast: 0,
    fade: 0,
    saturation: 0,
    temperature: 0,
    vignette: 0,
  },
}

/**
 * Apply CSS filters based on filter name
 */
export const getFilterCSS = (filterName: string): string => {
  const filters: { [key: string]: string } = {
    original: '',
    aden: 'contrast(0.9) brightness(1.2) saturate(0.85)',
    clarendon: 'contrast(1.2) saturate(1.35)',
    crema: 'contrast(0.9) brightness(1.1) saturate(0.9) sepia(0.2)',
    gingham: 'contrast(1.1) brightness(0.95) saturate(0.85)',
    juno: 'contrast(1.15) brightness(1.1) saturate(1.2) hue-rotate(-10deg)',
    lark: 'contrast(1.1) brightness(1.15) saturate(0.9)',
    ludwig: 'contrast(0.95) brightness(1.05) saturate(0.9) sepia(0.15)',
    moon: 'grayscale(1) contrast(1.1) brightness(0.9)',
  }
  return filters[filterName] || ''
}

/**
 * Apply adjustments to CSS filter
 */
export const getAdjustmentsCSS = (adjustments: ImageEditState['adjustments']): string => {
  const filters: string[] = []

  // Brightness: -100 to 100, convert to 0-2 range
  if (adjustments.brightness !== 0) {
    const brightness = 1 + adjustments.brightness / 100
    filters.push(`brightness(${brightness})`)
  }

  // Contrast: -100 to 100, convert to 0-2 range
  if (adjustments.contrast !== 0) {
    const contrast = 1 + adjustments.contrast / 100
    filters.push(`contrast(${contrast})`)
  }

  // Fade: 0 to 100, convert to opacity
  if (adjustments.fade !== 0) {
    const opacity = 1 - adjustments.fade / 200 // Max 50% fade
    filters.push(`opacity(${opacity})`)
  }

  // Saturation: -100 to 100, convert to 0-2 range
  if (adjustments.saturation !== 0) {
    const saturation = 1 + adjustments.saturation / 100
    filters.push(`saturate(${saturation})`)
  }

  // Temperature: -100 (cool/blue) to 100 (warm/yellow)
  if (adjustments.temperature !== 0) {
    const temp = adjustments.temperature / 100
    if (temp > 0) {
      // Warm (yellow)
      filters.push(`sepia(${temp * 0.5}) hue-rotate(${temp * 10}deg)`)
    } else {
      // Cool (blue)
      filters.push(`sepia(${Math.abs(temp) * 0.3}) hue-rotate(${temp * 15}deg)`)
    }
  }

  // Vignette: 0 to 100
  // This would need a more complex implementation with box-shadow or overlay
  // For now, we'll use a combination of brightness and contrast

  return filters.join(' ')
}

/**
 * Rotate image using canvas
 */
export const rotateImage = async (imageUrl: string, degrees: number): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image()
    // Only set crossOrigin for external URLs, not data URLs
    if (!imageUrl.startsWith('data:')) {
      img.crossOrigin = 'anonymous'
    }
    
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d')

        if (!ctx) {
          reject(new Error('Could not get canvas context'))
          return
        }

        // Calculate new dimensions after rotation
        const radians = (degrees * Math.PI) / 180
        const cos = Math.abs(Math.cos(radians))
        const sin = Math.abs(Math.sin(radians))
        const newWidth = img.width * cos + img.height * sin
        const newHeight = img.width * sin + img.height * cos

        canvas.width = newWidth
        canvas.height = newHeight

        // Set background to white for better quality
        ctx.fillStyle = '#FFFFFF'
        ctx.fillRect(0, 0, newWidth, newHeight)

        // Rotate and draw image
        ctx.translate(newWidth / 2, newHeight / 2)
        ctx.rotate(radians)
        ctx.drawImage(img, -img.width / 2, -img.height / 2)

        resolve(canvas.toDataURL('image/jpeg', 0.92))
      } catch (error) {
        reject(error)
      }
    }
    
    img.onerror = () => {
      reject(new Error('Failed to load image for rotation'))
    }
    
    img.src = imageUrl
  })
}

/**
 * Crop image using canvas
 */
export const cropImage = async (
  imageUrl: string,
  cropX: number,
  cropY: number,
  cropWidth: number,
  cropHeight: number
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image()
    // Only set crossOrigin for external URLs, not data URLs
    if (!imageUrl.startsWith('data:')) {
      img.crossOrigin = 'anonymous'
    }
    img.onload = () => {
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')

      if (!ctx) {
        reject(new Error('Could not get canvas context'))
        return
      }

      // Calculate actual crop coordinates
      const x = (cropX / 100) * img.width
      const y = (cropY / 100) * img.height
      const width = (cropWidth / 100) * img.width
      const height = (cropHeight / 100) * img.height

      canvas.width = width
      canvas.height = height

      ctx.drawImage(img, x, y, width, height, 0, 0, width, height)

      resolve(canvas.toDataURL('image/jpeg', 0.9))
    }
    img.onerror = reject
    img.src = imageUrl
  })
}

/**
 * Apply filters and adjustments to image using canvas
 */
export const applyFiltersToImage = async (
  imageUrl: string,
  filterName: string,
  adjustments: ImageEditState['adjustments']
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const img = new Image()
    // Only set crossOrigin for external URLs, not data URLs
    if (!imageUrl.startsWith('data:')) {
      img.crossOrigin = 'anonymous'
    }
    
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas')
        const ctx = canvas.getContext('2d', { willReadFrequently: true })

        if (!ctx) {
          reject(new Error('Could not get canvas context'))
          return
        }

        canvas.width = img.width
        canvas.height = img.height

        // Draw the image first
        ctx.drawImage(img, 0, 0)

        // Get filter CSS values
        const filterCSS = getFilterCSS(filterName)
        const adjustmentsCSS = getAdjustmentsCSS(adjustments)
        const combinedCSS = `${filterCSS} ${adjustmentsCSS}`.trim()

        // If no filters or adjustments, return original
        if (!combinedCSS) {
          resolve(canvas.toDataURL('image/jpeg', 0.92))
          return
        }

        // Parse CSS filters to extract numeric values
        const filterValues: { [key: string]: number } = {}
        const allFilters = combinedCSS.match(/(\w+)\(([^)]+)\)/g) || []
        
        allFilters.forEach(match => {
          const parts = match.match(/(\w+)\(([^)]+)\)/)
          if (parts) {
            const key = parts[1]
            const value = parseFloat(parts[2])
            // For multiple values of same type, multiply them
            if (key in filterValues) {
              filterValues[key] *= value
            } else {
              filterValues[key] = value
            }
          }
        })

        // Get image data for pixel manipulation
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
        const data = imageData.data

        // Extract values with defaults
        const brightness = filterValues.brightness ?? (1 + adjustments.brightness / 100)
        const contrast = filterValues.contrast ?? (1 + adjustments.contrast / 100)
        const saturation = filterValues.saturate ?? (1 + adjustments.saturation / 100)
        const fade = adjustments.fade / 200 // Max 50% fade

        // Apply filters to pixel data
        for (let i = 0; i < data.length; i += 4) {
          let r = data[i]
          let g = data[i + 1]
          let b = data[i + 2]

          // Apply brightness
          r = r * brightness
          g = g * brightness
          b = b * brightness

          // Apply contrast
          r = ((r - 128) * contrast) + 128
          g = ((g - 128) * contrast) + 128
          b = ((b - 128) * contrast) + 128

          // Apply saturation
          const gray = 0.299 * r + 0.587 * g + 0.114 * b
          r = gray + (r - gray) * saturation
          g = gray + (g - gray) * saturation
          b = gray + (b - gray) * saturation

          // Apply temperature (warm/cool)
          if (adjustments.temperature !== 0) {
            const temp = adjustments.temperature / 100
            if (temp > 0) {
              // Warm (add yellow/red)
              r = Math.min(255, r + temp * 20)
              b = Math.max(0, b - temp * 10)
            } else {
              // Cool (add blue)
              b = Math.min(255, b - temp * 20)
              r = Math.max(0, r + temp * 10)
            }
          }

          // Apply fade (blend with white)
          if (fade > 0) {
            r = r * (1 - fade) + 255 * fade
            g = g * (1 - fade) + 255 * fade
            b = b * (1 - fade) + 255 * fade
          }

          // Clamp values
          data[i] = Math.max(0, Math.min(255, r))
          data[i + 1] = Math.max(0, Math.min(255, g))
          data[i + 2] = Math.max(0, Math.min(255, b))
        }

        // Put modified data back
        ctx.putImageData(imageData, 0, 0)

        // Apply grayscale for moon filter
        if (filterName === 'moon' || filterValues.grayscale) {
          const grayData = ctx.getImageData(0, 0, canvas.width, canvas.height)
          const gray = grayData.data
          for (let i = 0; i < gray.length; i += 4) {
            const avg = 0.299 * gray[i] + 0.587 * gray[i + 1] + 0.114 * gray[i + 2]
            gray[i] = avg
            gray[i + 1] = avg
            gray[i + 2] = avg
          }
          ctx.putImageData(grayData, 0, 0)
        }

        // Apply sepia if present in filter
        if (filterValues.sepia) {
          const sepiaData = ctx.getImageData(0, 0, canvas.width, canvas.height)
          const sepia = sepiaData.data
          const sepiaValue = filterValues.sepia
          for (let i = 0; i < sepia.length; i += 4) {
            const r = sepia[i]
            const g = sepia[i + 1]
            const b = sepia[i + 2]
            sepia[i] = Math.min(255, (r * (1 - 0.607 * sepiaValue)) + (g * 0.769 * sepiaValue) + (b * 0.189 * sepiaValue))
            sepia[i + 1] = Math.min(255, (r * 0.349 * sepiaValue) + (g * (1 - 0.314 * sepiaValue)) + (b * 0.168 * sepiaValue))
            sepia[i + 2] = Math.min(255, (r * 0.272 * sepiaValue) + (g * 0.534 * sepiaValue) + (b * (1 - 0.869 * sepiaValue)))
          }
          ctx.putImageData(sepiaData, 0, 0)
        }

        // Apply hue-rotate if present
        if (filterValues['hue-rotate']) {
          const hueData = ctx.getImageData(0, 0, canvas.width, canvas.height)
          const hue = hueData.data
          const hueDegrees = filterValues['hue-rotate']
          
          for (let i = 0; i < hue.length; i += 4) {
            const r = hue[i]
            const g = hue[i + 1]
            const b = hue[i + 2]
            
            // Convert RGB to HSL, rotate hue, convert back
            const max = Math.max(r, g, b)
            const min = Math.min(r, g, b)
            const l = (max + min) / 2
            const delta = max - min
            
            if (delta !== 0) {
              let h = 0
              if (max === r) {
                h = ((g - b) / delta) % 6
              } else if (max === g) {
                h = (b - r) / delta + 2
              } else {
                h = (r - g) / delta + 4
              }
              h = (h * 60 + hueDegrees) % 360
              
              const s = delta / (1 - Math.abs(2 * l / 255 - 1))
              const c = (1 - Math.abs(2 * l / 255 - 1)) * s
              const x = c * (1 - Math.abs((h / 60) % 2 - 1))
              const m = l / 255 - c / 2
              
              let newR = 0, newG = 0, newB = 0
              if (h < 60) {
                newR = c; newG = x; newB = 0
              } else if (h < 120) {
                newR = x; newG = c; newB = 0
              } else if (h < 180) {
                newR = 0; newG = c; newB = x
              } else if (h < 240) {
                newR = 0; newG = x; newB = c
              } else if (h < 300) {
                newR = x; newG = 0; newB = c
              } else {
                newR = c; newG = 0; newB = x
              }
              
              hue[i] = Math.min(255, (newR + m) * 255)
              hue[i + 1] = Math.min(255, (newG + m) * 255)
              hue[i + 2] = Math.min(255, (newB + m) * 255)
            }
          }
          ctx.putImageData(hueData, 0, 0)
        }

        resolve(canvas.toDataURL('image/jpeg', 0.92))
      } catch (error) {
        reject(error)
      }
    }
    
    img.onerror = () => {
      reject(new Error('Failed to load image for filter application'))
    }
    
    img.src = imageUrl
  })
}

/**
 * Apply all edits to image and return edited data URL
 */
export const applyAllEdits = async (
  imageUrl: string,
  editState: ImageEditState
): Promise<string> => {
  let processedUrl = imageUrl

  // Apply rotation
  if (editState.rotation !== 0) {
    processedUrl = await rotateImage(processedUrl, editState.rotation)
  }

  // Apply crop
  if (
    editState.crop.x !== 0 ||
    editState.crop.y !== 0 ||
    editState.crop.width !== 100 ||
    editState.crop.height !== 100
  ) {
    processedUrl = await cropImage(
      processedUrl,
      editState.crop.x,
      editState.crop.y,
      editState.crop.width,
      editState.crop.height
    )
  }

  // Apply filters and adjustments
  if (editState.filter !== 'original' || 
      Object.values(editState.adjustments).some(val => val !== 0)) {
    processedUrl = await applyFiltersToImage(
      processedUrl,
      editState.filter,
      editState.adjustments
    )
  }

  return processedUrl
}

export { defaultEditState }

