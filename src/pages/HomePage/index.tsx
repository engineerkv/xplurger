import { useEffect, useRef, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { usePosts } from '../../hooks'
import { PageHeader } from '../../components/layout'
import VirtualizedPostList from '../../components/shared/VirtualizedPostList'
import { saveScrollPosition, getScrollPosition } from '../../utils/scrollPosition'
import './index.css'

const HomePage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { posts, loading, incrementLikeLevel } = usePosts()
  const hasRestoredScroll = useRef(false)
  const [initialScrollOffset, setInitialScrollOffset] = useState(0)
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

  // Save scroll position continuously while scrolling
  useEffect(() => {
    let scrollTimeout: ReturnType<typeof setTimeout>
    const handleScroll = () => {
      // Debounce scroll position saving
      clearTimeout(scrollTimeout)
      scrollTimeout = setTimeout(() => {
        saveScrollPosition('/')
      }, 100)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      clearTimeout(scrollTimeout)
    }
  }, [])

  // Restore scroll position when returning to this page
  useEffect(() => {
    const state = location.state as { fromComments?: boolean } | undefined
    if (state?.fromComments) {
      // Restore scroll position when returning from comments
      const savedScroll = getScrollPosition('/')
      if (savedScroll > 0) {
        setInitialScrollOffset(savedScroll)
        hasRestoredScroll.current = true
        // Also restore window scroll immediately
        requestAnimationFrame(() => {
          window.scrollTo({ top: savedScroll, behavior: 'auto' })
        })
      }
      // Clear the state flag
      window.history.replaceState({}, document.title)
    } else if (!hasRestoredScroll.current) {
      // On initial load, try to restore scroll position
      const savedScroll = getScrollPosition('/')
      if (savedScroll > 0) {
        setInitialScrollOffset(savedScroll)
        hasRestoredScroll.current = true
      }
    }
  }, [location.state])

  const handleComment = (postId: string) => {
    // Save current scroll position before navigating
    saveScrollPosition('/')
    navigate(`/comments/${postId}`, {
      state: { returnTo: '/', returnPath: 'home' }
    })
  }

  if (loading) {
    return (
      <div className="home-page" style={{ paddingTop: `${headerHeight}px` }}>
        <PageHeader title="Home" />
        <div className="posts-feed" style={{ flex: 1, minHeight: 0 }}>
          <div className="posts-loading-skeleton">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="post-skeleton">
                <div className="skeleton-header">
                  <div className="skeleton-avatar" />
                  <div className="skeleton-header-text">
                    <div className="skeleton-line skeleton-line-short" />
                    <div className="skeleton-line skeleton-line-very-short" />
                  </div>
                </div>
                <div className="skeleton-image" />
                <div className="skeleton-footer">
                  <div className="skeleton-line skeleton-line-medium" />
                  <div className="skeleton-line skeleton-line-long" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="home-page" style={{ paddingTop: `${headerHeight}px` }}>
      <PageHeader title="Home" />
      <div className="posts-feed" style={{ flex: 1, minHeight: 0 }}>
        <VirtualizedPostList
          posts={posts}
          onIncrementLikeLevel={incrementLikeLevel}
          onComment={handleComment}
          initialScrollOffset={initialScrollOffset}
        />
      </div>
    </div>
  )
}

export default HomePage
