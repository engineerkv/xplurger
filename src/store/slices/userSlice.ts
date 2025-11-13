import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface User {
  id: string
  username: string
  name: string
  avatar: string
  bio?: string
  gender?: string
  location?: string
  followers?: number
  following?: number
  posts?: number
  travelogue?: {
    miles: number
    countries: number
    cities: number
  }
  level?: {
    name: string
    counts: number
    rewards: {
      current: number
      total: number
    }
    raffle: boolean
  }
  activity?: {
    kudos: number
    videoViews: number
    explurges: number
    bucketList: number
    saved: number
  }
}

interface UserState {
  currentUser: User | null
  loading: boolean
  error: string | null
}

const initialState: UserState = {
  currentUser: {
    id: '1',
    username: 'kamal_verma',
    name: 'Kamal Verma',
    avatar: 'https://picsum.photos/id/1/200/200',
    gender: 'Male',
    location: 'Kota, India',
    following: 4,
    followers: 29,
    posts: 3,
    travelogue: {
      miles: 0,
      countries: 1,
      cities: 1,
    },
    level: {
      name: 'Cobalt',
      counts: 8400,
      rewards: {
        current: 74,
        total: 110,
      },
      raffle: true,
    },
    activity: {
      kudos: 73,
      videoViews: 244,
      explurges: 3,
      bucketList: 2,
      saved: 0,
    },
  },
  loading: false,
  error: null,
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setCurrentUser: (state, action: PayloadAction<User>) => {
      state.currentUser = action.payload
      state.loading = false
      state.error = null
    },
    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.currentUser) {
        state.currentUser = { ...state.currentUser, ...action.payload }
      }
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
      state.loading = false
    },
    logout: (state) => {
      state.currentUser = null
      state.loading = false
      state.error = null
    },
  },
})

export const { setCurrentUser, updateUser, setLoading, setError, logout } = userSlice.actions
export default userSlice.reducer

