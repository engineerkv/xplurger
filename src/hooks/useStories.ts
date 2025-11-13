import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { setStories, setLoading, setError, markAsViewed } from '../store/slices/storiesSlice'
import { storiesService } from '../services'

/**
 * Custom hook for stories feature
 */
export const useStories = () => {
  const dispatch = useAppDispatch()
  const { stories, loading, error, isInitialized } = useAppSelector(state => state.stories)

  useEffect(() => {
    // Only load if data hasn't been initialized yet
    if (!isInitialized && !loading) {
      const loadStories = async () => {
        dispatch(setLoading(true))
        try {
          const fetchedStories = await storiesService.fetchStories()
          dispatch(setStories(fetchedStories))
        } catch (err) {
          dispatch(setError(err instanceof Error ? err.message : 'Failed to load stories'))
        }
      }

      loadStories()
    }
  }, [dispatch, isInitialized, loading])

  const handleMarkAsViewed = (storyId: string) => {
    dispatch(markAsViewed(storyId))
  }

  return {
    stories,
    loading,
    error,
    markAsViewed: handleMarkAsViewed,
  }
}

