import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface Story {
  id: string
  username: string
  avatar: string
  isViewed?: boolean
}

interface StoriesState {
  stories: Story[]
  loading: boolean
  error: string | null
  isInitialized: boolean
}

const initialState: StoriesState = {
  stories: [],
  loading: false,
  error: null,
  isInitialized: false,
}

const storiesSlice = createSlice({
  name: 'stories',
  initialState,
  reducers: {
    setStories: (state, action: PayloadAction<Story[]>) => {
      state.stories = action.payload
      state.loading = false
      state.error = null
      state.isInitialized = true
    },
    markAsViewed: (state, action: PayloadAction<string>) => {
      const story = state.stories.find(s => s.id === action.payload)
      if (story) {
        story.isViewed = true
      }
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

export const { setStories, markAsViewed, setLoading, setError } = storiesSlice.actions
export default storiesSlice.reducer

