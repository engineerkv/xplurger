import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

const ScrollToTop = () => {
  const { pathname, state } = useLocation()

  useEffect(() => {
    // Don't scroll to top if coming back from comments page
    // The scroll position will be restored by the page component
    const isReturningFromComments = (state as { fromComments?: boolean })?.fromComments
    
    if (!isReturningFromComments) {
      // Only scroll to top for new page navigations
      // Exclude comments page from auto-scroll
      if (!pathname.startsWith('/comments')) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
  }, [pathname, state])

  return null
}

export default ScrollToTop

