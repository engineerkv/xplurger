import type { Chat, Note } from '../store/slices/messagesSlice'
import {
  MESSAGE_USER_NAMES,
  MESSAGE_TEMPLATES,
  MESSAGE_TIMESTAMPS,
  getRandomImageId,
  getRandomItem,
} from '../constants/data'

/**
 * Service for messages-related API calls
 * All data comes from constants files
 */

export const messagesService = {
  /**
   * Fetch all chats
   */
  async fetchChats(): Promise<Chat[]> {
    await new Promise(resolve => setTimeout(resolve, 300))

    const chats: Chat[] = []

    // Generate 6-10 random chats
    const chatCount = Math.floor(Math.random() * 5) + 6

    for (let i = 0; i < chatCount; i++) {
      const hasMessages = Math.random() < 0.4 // 40% have messages
      const messages = hasMessages
        ? [
            {
              id: `msg-${i}-1`,
              senderId: `sender-${i}`,
              senderName: MESSAGE_USER_NAMES[i % MESSAGE_USER_NAMES.length],
              senderAvatar: `https://picsum.photos/id/${getRandomImageId()}/200/200`,
              text: getRandomItem(MESSAGE_TEMPLATES),
              timestamp: '16:38',
              type: 'text' as const,
              reactions: Math.random() < 0.3 ? ['😊', '❤️'] : undefined,
            },
            ...(Math.random() < 0.5
              ? [
                  {
                    id: `msg-${i}-2`,
                    senderId: `sender-${i}`,
                    senderName: MESSAGE_USER_NAMES[i % MESSAGE_USER_NAMES.length],
                    senderAvatar: `https://picsum.photos/id/${getRandomImageId()}/200/200`,
                    image: `https://picsum.photos/id/${getRandomImageId()}/400/600`,
                    timestamp: '16:40',
                    type: 'image' as const,
                  },
                ]
              : []),
          ]
        : []

      const userName = MESSAGE_USER_NAMES[i % MESSAGE_USER_NAMES.length]
      chats.push({
        id: `chat-${i + 1}`,
        userId: `user-${i}`,
        username: userName.toLowerCase().replace(/\s+/g, '_'),
        name: userName,
        avatar: `https://picsum.photos/id/${getRandomImageId()}/200/200`,
        lastMessage: hasMessages
          ? messages[messages.length - 1].text || 'Sent an attachment'
          : Math.random() < 0.5
            ? 'Active 3h ago'
            : 'Sent an attachment',
        lastMessageTime: getRandomItem(MESSAGE_TIMESTAMPS),
        unread: Math.random() < 0.4,
        messages: messages,
      })
    }

    return chats
  },

  /**
   * Fetch notes
   */
  async fetchNotes(): Promise<Note[]> {
    await new Promise(resolve => setTimeout(resolve, 200))

    const notes: Note[] = [
      {
        id: 'note-1',
        userId: 'current_user',
        username: 'your_note',
        name: 'Your note',
        avatar: `https://picsum.photos/id/${getRandomImageId()}/200/200`,
        content: 'Your note content',
      },
      {
        id: 'note-2',
        userId: 'user-1',
        username: MESSAGE_USER_NAMES[0].toLowerCase().replace(/\s+/g, '_'),
        name: MESSAGE_USER_NAMES[0],
        avatar: `https://picsum.photos/id/${getRandomImageId()}/200/200`,
        content: '|| Music track - Artist Name',
      },
      {
        id: 'note-3',
        userId: 'user-2',
        username: MESSAGE_USER_NAMES[1].toLowerCase().replace(/\s+/g, '_'),
        name: MESSAGE_USER_NAMES[1],
        avatar: `https://picsum.photos/id/${getRandomImageId()}/200/200`,
        content: '|| Song title - Artist',
      },
    ]

    return notes
  },
}
