import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface Notification {
  id: string
  type: 'follow_request' | 'story_like' | 'post_like' | 'comment' | 'mention'
  users: {
    id: string
    username: string
    avatar: string
  }[]
  text: string
  timestamp: string
  thumbnail?: string
  read: boolean
}

interface NotificationsState {
  notifications: Notification[]
  followRequests: Notification[]
  loading: boolean
  error: string | null
  isInitialized: boolean
}

const initialState: NotificationsState = {
  notifications: [],
  followRequests: [],
  loading: false,
  error: null,
  isInitialized: false,
}

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    setNotifications: (state, action: PayloadAction<Notification[]>) => {
      state.notifications = action.payload
      state.loading = false
      state.error = null
      state.isInitialized = true
    },
    setFollowRequests: (state, action: PayloadAction<Notification[]>) => {
      state.followRequests = action.payload
      // Set initialized when both are set
      if (state.notifications.length > 0) {
        state.isInitialized = true
      }
    },
    markAsRead: (state, action: PayloadAction<string>) => {
      const notification = state.notifications.find(n => n.id === action.payload)
      if (notification) {
        notification.read = true
      }
    },
    markAllAsRead: state => {
      state.notifications.forEach(n => (n.read = true))
      state.followRequests.forEach(n => (n.read = true))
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

export const { setNotifications, setFollowRequests, markAsRead, markAllAsRead, setLoading, setError } =
  notificationsSlice.actions
export default notificationsSlice.reducer

