import { useEffect, useState, useRef } from 'react'

/**
 * Custom hook to calculate container height dynamically
 * Handles multiple fallback methods for accurate height calculation
 */
export const useContainerHeight = (minHeight: number = 600) => {
  const containerRef = useRef<HTMLDivElement>(null)
  const [height, setHeight] = useState(() => {
    // Initial height calculation - use viewport height
    // Account for PageHeader (~60px) and bottom nav on mobile (~60px)
    const pageHeaderHeight = 60
    const navHeight = window.innerWidth < 1024 ? 60 : 0
    const availableHeight = window.innerHeight - pageHeaderHeight - navHeight
    return Math.max(availableHeight, minHeight)
  })

  useEffect(() => {
    const updateHeight = () => {
      if (!containerRef.current) return

      // Calculate from viewport (most reliable for scrollable containers)
      // Since app-main is scrollable, we need to use viewport height
      // Account for PageHeader (sticky, ~60px) and bottom nav on mobile (~60px)
      let calculatedHeight = window.innerHeight

      // Try to get actual PageHeader height if available
      const pageHeader = document.querySelector('.page-header')
      if (pageHeader) {
        const headerRect = pageHeader.getBoundingClientRect()
        calculatedHeight = window.innerHeight - headerRect.height
      } else {
        // Fallback to estimated header height
        calculatedHeight = window.innerHeight - 60
      }

      // Account for bottom nav on mobile
      if (window.innerWidth < 1024) {
        calculatedHeight -= 60
      }

      // Ensure we have a reasonable height (at least minHeight)
      // For virtualization, we want enough height to show multiple items
      const finalHeight = Math.max(calculatedHeight, minHeight)
      setHeight(finalHeight)
    }

    // Initial calculation
    updateHeight()

    // Use ResizeObserver for dynamic updates
    let resizeObserver: ResizeObserver | null = null
    if (containerRef.current && 'ResizeObserver' in window) {
      resizeObserver = new ResizeObserver(updateHeight)
      // Observe both the container and its parent
      resizeObserver.observe(containerRef.current)
      if (containerRef.current.parentElement) {
        resizeObserver.observe(containerRef.current.parentElement)
      }
    }

    window.addEventListener('resize', updateHeight)

    // Multiple delayed updates to catch layout changes
    const timeouts = [
      setTimeout(updateHeight, 0),
      setTimeout(updateHeight, 50),
      setTimeout(updateHeight, 150),
      setTimeout(updateHeight, 300),
    ]

    return () => {
      window.removeEventListener('resize', updateHeight)
      timeouts.forEach(clearTimeout)
      resizeObserver?.disconnect()
    }
  }, [minHeight])

  return { containerRef, height }
}

