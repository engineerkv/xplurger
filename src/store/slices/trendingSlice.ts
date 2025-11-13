import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { Post } from './postsSlice'

interface TrendingState {
  posts: Post[]
  loading: boolean
  error: string | null
  isInitialized: boolean // Track if data has been loaded at least once
}

const initialState: TrendingState = {
  posts: [],
  loading: false,
  error: null,
  isInitialized: false,
}

const trendingSlice = createSlice({
  name: 'trending',
  initialState,
  reducers: {
    setTrendingPosts: (state, action: PayloadAction<Post[]>) => {
      state.posts = action.payload
      state.loading = false
      state.error = null
      state.isInitialized = true
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
      state.loading = false
    },
    incrementLikeLevel: (state, action: PayloadAction<string>) => {
      const post = state.posts.find(p => p.id === action.payload)
      if (post) {
        const currentLevel = post.likeLevel ?? 0
        const newLevel = (currentLevel + 1) % 4 // Cycle: 0→1→2→3→0
        
        // Calculate expected likes for each level
        const getExpectedLikes = (level: number) => {
          if (level === 0) return 0
          if (level === 1) return 1
          if (level === 2) return 3 // 1 + 2
          if (level === 3) return 6 // 1 + 2 + 3
          return 0
        }
        
        const currentExpectedLikes = getExpectedLikes(currentLevel)
        const newExpectedLikes = getExpectedLikes(newLevel)
        const likesDifference = newExpectedLikes - currentExpectedLikes
        
        post.likeLevel = newLevel
        post.isLiked = newLevel > 0
        post.likes = Math.max(0, post.likes + likesDifference)
      }
    },
  },
})

export const { setTrendingPosts, setLoading, setError, incrementLikeLevel } = trendingSlice.actions
export default trendingSlice.reducer

