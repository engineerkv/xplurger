import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { setSuggestions, setLoading, setError, removeSuggestion } from '../store/slices/suggestionsSlice'
import { suggestionsService } from '../services'

/**
 * Custom hook for suggestions feature
 */
export const useSuggestions = () => {
  const dispatch = useAppDispatch()
  const { suggestions, loading, error, isInitialized } = useAppSelector(state => state.suggestions)

  useEffect(() => {
    // Only load if data hasn't been initialized yet
    if (!isInitialized && !loading) {
      const loadSuggestions = async () => {
        dispatch(setLoading(true))
        try {
          const fetchedSuggestions = await suggestionsService.fetchSuggestions()
          dispatch(setSuggestions(fetchedSuggestions))
        } catch (err) {
          dispatch(setError(err instanceof Error ? err.message : 'Failed to load suggestions'))
        }
      }

      loadSuggestions()
    }
  }, [dispatch, isInitialized, loading])

  const handleRemoveSuggestion = (id: string) => {
    dispatch(removeSuggestion(id))
  }

  return {
    suggestions,
    loading,
    error,
    removeSuggestion: handleRemoveSuggestion,
  }
}

