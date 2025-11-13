import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { setStories, setLoading, setError, markAsViewed } from '../store/slices/storiesSlice'
import { storiesService } from '../services'

/**
 * Custom hook for stories feature
 */
export const useStories = () => {
  const dispatch = useAppDispatch()
  const { stories, loading, error } = useAppSelector(state => state.stories)

  useEffect(() => {
    const loadStories = async () => {
      if (stories.length === 0) {
        dispatch(setLoading(true))
        try {
          const fetchedStories = await storiesService.fetchStories()
          dispatch(setStories(fetchedStories))
        } catch (err) {
          dispatch(setError(err instanceof Error ? err.message : 'Failed to load stories'))
        }
      }
    }

    loadStories()
  }, [dispatch, stories.length])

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

