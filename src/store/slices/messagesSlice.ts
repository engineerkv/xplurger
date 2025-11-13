import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export interface Message {
  id: string
  senderId: string
  senderName: string
  senderAvatar: string
  text?: string
  image?: string
  timestamp: string
  type: 'text' | 'image' | 'attachment'
  reactions?: string[]
}

export interface Chat {
  id: string
  userId: string
  username: string
  name: string
  avatar: string
  lastMessage: string
  lastMessageTime: string
  unread: boolean
  isActive?: boolean
  messages: Message[]
}

export interface Note {
  id: string
  userId: string
  username: string
  name: string
  avatar: string
  content: string
}

interface MessagesState {
  chats: Chat[]
  activeChatId: string | null
  notes: Note[]
  loading: boolean
  error: string | null
  isInitialized: boolean
}

const initialState: MessagesState = {
  chats: [],
  activeChatId: null,
  notes: [],
  loading: false,
  error: null,
  isInitialized: false,
}

const messagesSlice = createSlice({
  name: 'messages',
  initialState,
  reducers: {
    setChats: (state, action: PayloadAction<Chat[]>) => {
      state.chats = action.payload
      state.loading = false
      state.error = null
      state.isInitialized = true
    },
    setActiveChat: (state, action: PayloadAction<string | null>) => {
      state.activeChatId = action.payload
      // Mark chat as read when opened
      if (action.payload) {
        const chat = state.chats.find(c => c.id === action.payload)
        if (chat) {
          chat.unread = false
        }
      }
    },
    addMessage: (state, action: PayloadAction<{ chatId: string; message: Message }>) => {
      const chat = state.chats.find(c => c.id === action.payload.chatId)
      if (chat) {
        chat.messages.push(action.payload.message)
        chat.lastMessage = action.payload.message.text || 'Sent an attachment'
        chat.lastMessageTime = action.payload.message.timestamp
      }
    },
    setNotes: (state, action: PayloadAction<Note[]>) => {
      state.notes = action.payload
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

export const { setChats, setActiveChat, addMessage, setNotes, setLoading, setError } = messagesSlice.actions
export default messagesSlice.reducer

