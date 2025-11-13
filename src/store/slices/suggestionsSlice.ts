import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface SuggestedUser {
  id: string
  username: string
  name?: string
  avatar: string
  followedBy?: string
}

interface SuggestionsState {
  suggestions: SuggestedUser[]
  loading: boolean
  error: string | null
  isInitialized: boolean
}

const initialState: SuggestionsState = {
  suggestions: [],
  loading: false,
  error: null,
  isInitialized: false,
}

const suggestionsSlice = createSlice({
  name: 'suggestions',
  initialState,
  reducers: {
    setSuggestions: (state, action: PayloadAction<SuggestedUser[]>) => {
      state.suggestions = action.payload
      state.loading = false
      state.error = null
      state.isInitialized = true
    },
    removeSuggestion: (state, action: PayloadAction<string>) => {
      state.suggestions = state.suggestions.filter(s => s.id !== action.payload)
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
      state.loading = false
    },
  },
})

export const { setSuggestions, removeSuggestion, setLoading, setError } = suggestionsSlice.actions
export default suggestionsSlice.reducer

