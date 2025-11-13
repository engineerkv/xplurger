/**
 * Scroll Position Management
 * Saves and restores scroll position when navigating between pages
 */

const SCROLL_POSITION_KEY = 'xplurger-scroll-positions'

interface ScrollPositions {
  [path: string]: number | { scrollTop: number; scrollLeft: number }
}

/**
 * Save scroll position for a specific path
 */
export const saveScrollPosition = (path: string): void => {
  try {
    const positions: ScrollPositions = JSON.parse(
      sessionStorage.getItem(SCROLL_POSITION_KEY) || '{}'
    )
    positions[path] = window.scrollY || document.documentElement.scrollTop
    sessionStorage.setItem(SCROLL_POSITION_KEY, JSON.stringify(positions))
  } catch (e) {
    // Failed to save scroll position - continue silently
  }
}

/**
 * Get saved scroll position for a specific path
 */
export const getScrollPosition = (path: string): number => {
  try {
    const positions: ScrollPositions = JSON.parse(
      sessionStorage.getItem(SCROLL_POSITION_KEY) || '{}'
    )
    const position = positions[path]
    if (typeof position === 'number') {
      return position
    }
    return 0
  } catch (e) {
    return 0
  }
}

/**
 * Save scroll position for grid (with both scrollTop and scrollLeft)
 */
export const saveGridScrollPosition = (path: string, scrollTop: number, scrollLeft: number = 0): void => {
  try {
    const positions: ScrollPositions = JSON.parse(
      sessionStorage.getItem(SCROLL_POSITION_KEY) || '{}'
    )
    // Store as object for grid, or number for list
    positions[path] = { scrollTop, scrollLeft }
    sessionStorage.setItem(SCROLL_POSITION_KEY, JSON.stringify(positions))
  } catch (e) {
    // Failed to save grid scroll position - continue silently
  }
}

/**
 * Get saved grid scroll position
 */
export const getGridScrollPosition = (path: string): { scrollTop: number; scrollLeft: number } => {
  try {
    const positions: ScrollPositions = JSON.parse(
      sessionStorage.getItem(SCROLL_POSITION_KEY) || '{}'
    )
    const position = positions[path]
    if (typeof position === 'object' && position !== null) {
      return { scrollTop: position.scrollTop || 0, scrollLeft: position.scrollLeft || 0 }
    }
    return { scrollTop: 0, scrollLeft: 0 }
  } catch (e) {
    return { scrollTop: 0, scrollLeft: 0 }
  }
}

/**
 * Restore scroll position for a specific path
 */
export const restoreScrollPosition = (path: string, delay: number = 100): void => {
  const position = getScrollPosition(path)
  if (position > 0) {
    // Use setTimeout to ensure DOM is ready
    setTimeout(() => {
      window.scrollTo({ top: position, behavior: 'auto' })
    }, delay)
  }
}

/**
 * Clear scroll position for a specific path
 */
export const clearScrollPosition = (path: string): void => {
  try {
    const positions: ScrollPositions = JSON.parse(
      sessionStorage.getItem(SCROLL_POSITION_KEY) || '{}'
    )
    delete positions[path]
    sessionStorage.setItem(SCROLL_POSITION_KEY, JSON.stringify(positions))
  } catch (e) {
    // Ignore errors
  }
}

/**
 * Clear all scroll positions
 */
export const clearAllScrollPositions = (): void => {
  try {
    sessionStorage.removeItem(SCROLL_POSITION_KEY)
  } catch (e) {
    // Ignore errors
  }
}

