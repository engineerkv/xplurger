import { useRef, useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useTrending } from '../../hooks'
import { PageHeader } from '../../components/layout'
import VirtualizedTrendingGrid from '../../components/shared/VirtualizedTrendingGrid'
import { getGridScrollPosition } from '../../utils/scrollPosition'
import './index.css'

const TrendingPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { posts, loading } = useTrending()
  const hasRestoredScroll = useRef(false)
  const [initialScrollOffset, setInitialScrollOffset] = useState<{
    scrollTop: number
    scrollLeft: number
  }>({ scrollTop: 0, scrollLeft: 0 })
  const [headerHeight, setHeaderHeight] = useState(65)

  // Calculate header height dynamically
  useEffect(() => {
    const updateHeaderHeight = () => {
      const header = document.querySelector('.page-header')
      if (header) {
        const height = header.getBoundingClientRect().height
        setHeaderHeight(height)
      }
    }
    updateHeaderHeight()
    window.addEventListener('resize', updateHeaderHeight)
    return () => window.removeEventListener('resize', updateHeaderHeight)
  }, [])

  // Restore scroll position when returning to this page
  useEffect(() => {
    const state = location.state as { fromComments?: boolean } | undefined
    if (state?.fromComments) {
      // Restore scroll position when returning from comments
      const savedScroll = getGridScrollPosition('/trending')
      setInitialScrollOffset(savedScroll)
      hasRestoredScroll.current = true
      // Clear the state flag
      window.history.replaceState({}, document.title)
    } else if (!hasRestoredScroll.current) {
      // On initial load, try to restore scroll position
      const savedScroll = getGridScrollPosition('/trending')
      setInitialScrollOffset(savedScroll)
      hasRestoredScroll.current = true
    }
  }, [location.state])

  const handleVideoClick = (postId: string) => {
    navigate(`/comments/${postId}`, {
      state: { returnTo: '/trending', returnPath: 'trending' },
    })
  }

  if (loading) {
    return (
      <div className="trending-page" style={{ paddingTop: `${headerHeight + 24}px` }}>
        <PageHeader title="Trending" />
        <div className="trending-grid">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="video-item-skeleton">
              <div className="skeleton-thumbnail" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="trending-page" style={{ paddingTop: `${headerHeight + 24}px` }}>
      <PageHeader title="Trending" />
      <div className="trending-grid" style={{ flex: 1, minHeight: 0 }}>
        <VirtualizedTrendingGrid
          posts={posts}
          onClick={handleVideoClick}
          initialScrollOffset={initialScrollOffset}
        />
      </div>
    </div>
  )
}

export default TrendingPage
