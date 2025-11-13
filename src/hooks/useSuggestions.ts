import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { setSuggestions, setLoading, setError, removeSuggestion } from '../store/slices/suggestionsSlice'
import { suggestionsService } from '../services'

/**
 * Custom hook for suggestions feature
 */
export const useSuggestions = () => {
  const dispatch = useAppDispatch()
  const { suggestions, loading, error } = useAppSelector(state => state.suggestions)

  useEffect(() => {
    const loadSuggestions = async () => {
      if (suggestions.length === 0) {
        dispatch(setLoading(true))
        try {
          const fetchedSuggestions = await suggestionsService.fetchSuggestions()
          dispatch(setSuggestions(fetchedSuggestions))
        } catch (err) {
          dispatch(setError(err instanceof Error ? err.message : 'Failed to load suggestions'))
        }
      }
    }

    loadSuggestions()
  }, [dispatch, suggestions.length])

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

