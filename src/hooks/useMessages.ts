import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { setChats, setNotes, setLoading, setError, setActiveChat, addMessage } from '../store/slices/messagesSlice'
import { messagesService } from '../services'
import type { Message } from '../store/slices/messagesSlice'

/**
 * Custom hook for messages feature
 */
export const useMessages = () => {
  const dispatch = useAppDispatch()
  const { chats, activeChatId, notes, loading, error, isInitialized } = useAppSelector(state => state.messages)

  useEffect(() => {
    // Only load if data hasn't been initialized yet
    if (!isInitialized && !loading) {
      const loadData = async () => {
        dispatch(setLoading(true))
        try {
          const [fetchedChats, fetchedNotes] = await Promise.all([
            messagesService.fetchChats(),
            messagesService.fetchNotes(),
          ])
          dispatch(setChats(fetchedChats))
          dispatch(setNotes(fetchedNotes))
        } catch (err) {
          dispatch(setError(err instanceof Error ? err.message : 'Failed to load messages'))
        }
      }

      loadData()
    }
  }, [dispatch, isInitialized, loading])

  const handleSetActiveChat = (chatId: string | null) => {
    dispatch(setActiveChat(chatId))
  }

  const handleSendMessage = (chatId: string, message: Message) => {
    dispatch(addMessage({ chatId, message }))
  }

  const activeChat = activeChatId ? chats.find(c => c.id === activeChatId) : null

  return {
    chats,
    activeChat,
    activeChatId,
    notes,
    loading,
    error,
    setActiveChat: handleSetActiveChat,
    sendMessage: handleSendMessage,
  }
}

