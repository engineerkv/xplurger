import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { setPosts, setLoading, setError } from '../store/slices/postsSlice'
import { trendingService } from '../services'

/**
 * Custom hook for trending videos
 */
export const useTrending = () => {
  const dispatch = useAppDispatch()
  const { posts, loading, error } = useAppSelector(state => state.posts)

  useEffect(() => {
    const loadTrending = async () => {
      dispatch(setLoading(true))
      try {
        const trendingVideos = await trendingService.fetchTrendingVideos()
        dispatch(setPosts(trendingVideos))
      } catch (err) {
        dispatch(setError(err instanceof Error ? err.message : 'Failed to load trending videos'))
      }
    }

    loadTrending()
  }, [dispatch])

  return {
    posts,
    loading,
    error,
  }
}

