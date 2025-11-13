import { configureStore } from '@reduxjs/toolkit'
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage'
import { combineReducers } from '@reduxjs/toolkit'

// Feature slices
import postsReducer from './slices/postsSlice'
import userReducer from './slices/userSlice'
import storiesReducer from './slices/storiesSlice'
import suggestionsReducer from './slices/suggestionsSlice'
import messagesReducer from './slices/messagesSlice'
import notificationsReducer from './slices/notificationsSlice'

const rootReducer = combineReducers({
  posts: postsReducer,
  user: userReducer,
  stories: storiesReducer,
  suggestions: suggestionsReducer,
  messages: messagesReducer,
  notifications: notificationsReducer,
})

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['user', 'posts'], // Only persist user and posts
}

const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
})

export const persistor = persistStore(store)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

