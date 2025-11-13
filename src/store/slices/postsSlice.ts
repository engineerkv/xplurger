import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface MediaItem {
  url: string
  type: 'image' | 'video'
  overlayText?: {
    line1: string
    line2: string
  }
}

export interface Location {
  name: string
  lat: number
  lng: number
  address?: string
}

export type PostType = 'regular' | 'explurged' | 'ad'

export interface Post {
  id: string
  type?: PostType // Defaults to 'regular'
  username: string // Used for internal manipulation
  name?: string // Display name shown in captions
  avatar: string
  isVerified?: boolean
  timestamp: string
  music?: string
  media: MediaItem[] // Array of media items for carousel
  image?: string // Deprecated: kept for backward compatibility
  overlayText?: {
    line1: string
    line2: string
  }
  likes: number
  comments: number
  isLiked: boolean
  likeLevel?: number // 0, 1, 2, or 3 - tracks how many like buttons are highlighted
  likedBy?: string // Username of someone who liked it
  caption?: string
  isVideo?: boolean // Deprecated: use media[].type instead
  // Explurged post fields
  location?: Location
  miles?: number // Distance traveled
  explurgedCount?: number // Number of others who explurged
  // Ad post fields
  isSponsored?: boolean
  adLabel?: string
  // Post creation options
  explurgeInLocation?: {
    id: string
    name: string
    address: string
    thumbnail: string
    explurgeIns: number
    rating?: number
    distance: number
    category?: 'cafe' | 'tourist' | 'all'
  }
  travelingToDestination?: {
    id: string
    name: string
    location: string
    thumbnail: string
    explurgeIns: number
    rating?: number
    distance: number
    isBucketList: boolean
  }
  bucketListItem?: {
    id: string
    name: string
    address: string
    thumbnail: string
    explurgeIns: number
    rating: number
    distance: number
    category: 'cafe' | 'tourist' | 'all'
    isCompleted: boolean
    country: string
  }
  taggedUsers?: Array<{
    id: string
    name: string
    username: string
    avatar: string
    location: string
    distance: number
    isFollowed: boolean
  }>
}

interface PostsState {
  posts: Post[]
  loading: boolean
  error: string | null
  isInitialized: boolean // Track if data has been loaded at least once
}

const initialState: PostsState = {
  posts: [],
  loading: false,
  error: null,
  isInitialized: false,
}

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    setPosts: (state, action: PayloadAction<Post[]>) => {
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
    toggleLike: (state, action: PayloadAction<string>) => {
      const post = state.posts.find(p => p.id === action.payload)
      if (post) {
        post.isLiked = !post.isLiked
        post.likes += post.isLiked ? 1 : -1
      }
    },
    addLikes: (state, action: PayloadAction<{ postId: string; count: number }>) => {
      const post = state.posts.find(p => p.id === action.payload.postId)
      if (post) {
        post.likes += action.payload.count
        post.isLiked = true
      }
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
    addPost: (state, action: PayloadAction<Post>) => {
      state.posts.unshift(action.payload)
    },
  },
})

export const { setPosts, setLoading, setError, toggleLike, addLikes, addPost, incrementLikeLevel } = postsSlice.actions
export default postsSlice.reducer

