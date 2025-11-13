import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { setTrendingPosts, setLoading, setError, incrementLikeLevel } from '../store/slices/trendingSlice'
import { trendingService } from '../services'

/**
 * Custom hook for trending videos
 * Only loads data once on first mount if not already initialized
 */
export const useTrending = () => {
  const dispatch = useAppDispatch()
  const { posts, loading, error, isInitialized } = useAppSelector(state => state.trending)

  useEffect(() => {
    // Only load if data hasn't been initialized yet
    if (!isInitialized && !loading) {
      const loadTrending = async () => {
        dispatch(setLoading(true))
        try {
          const trendingVideos = await trendingService.fetchTrendingVideos()
          dispatch(setTrendingPosts(trendingVideos))
        } catch (err) {
          dispatch(setError(err instanceof Error ? err.message : 'Failed to load trending videos'))
        }
      }

      loadTrending()
    }
  }, [dispatch, isInitialized, loading])

  const handleIncrementLikeLevel = (postId: string) => {
    dispatch(incrementLikeLevel(postId))
  }

  return {
    posts,
    loading,
    error,
    incrementLikeLevel: handleIncrementLikeLevel,
  }
}

