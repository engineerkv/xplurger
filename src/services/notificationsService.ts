import type { Notification } from '../store/slices/notificationsSlice'
import {
  NOTIFICATION_USER_NAMES,
  NOTIFICATION_TYPES,
  NOTIFICATION_TEXTS,
  getRandomImageId,
  getRandomItem,
} from '../constants/data'

/**
 * Service for notifications-related API calls
 * All data comes from constants files
 */

export const notificationsService = {
  /**
   * Fetch all notifications
   */
  async fetchNotifications(): Promise<Notification[]> {
    await new Promise(resolve => setTimeout(resolve, 300))

    const notifications: Notification[] = []

    // Generate 8-15 random notifications
    const notificationCount = Math.floor(Math.random() * 8) + 8

    // Shuffle names to get random selection
    const shuffledNames = [...NOTIFICATION_USER_NAMES].sort(() => Math.random() - 0.5)
    let nameIndex = 0

    for (let i = 0; i < notificationCount; i++) {
      const type = getRandomItem(NOTIFICATION_TYPES)
      const userCount = type === 'story_like' || type === 'post_like' ? Math.floor(Math.random() * 3) + 1 : 1

      const selectedNames: string[] = []
      const users = Array.from({ length: Math.min(userCount, 2) }, (_, idx) => {
        const name = shuffledNames[(nameIndex + idx) % shuffledNames.length]
        selectedNames.push(name)
        return {
          id: `user-${i}-${idx}`,
          username: name,
          avatar: `https://picsum.photos/id/${getRandomImageId()}/200/200`,
        }
      })
      nameIndex += userCount

      const notification: Notification = {
        id: `notif-${i + 1}`,
        type: type,
        users: users,
        text: NOTIFICATION_TEXTS[type](selectedNames),
        timestamp: i < 3 ? '1h' : i < 6 ? '4h' : i < 10 ? '1d' : '4d',
        thumbnail: type === 'post_like' ? `https://picsum.photos/id/${getRandomImageId()}/400/400` : `https://picsum.photos/id/${getRandomImageId()}/200/200`,
        read: Math.random() < 0.4,
      }

      notifications.push(notification)
    }

    return notifications
  },

  /**
   * Fetch follow requests
   */
  async fetchFollowRequests(): Promise<Notification[]> {
    await new Promise(resolve => setTimeout(resolve, 200))

    const requests: Notification[] = []

    // Generate 1-3 follow requests
    const requestCount = Math.floor(Math.random() * 3) + 1
    const shuffledNames = [...NOTIFICATION_USER_NAMES].sort(() => Math.random() - 0.5)

    for (let i = 0; i < requestCount; i++) {
      const name = shuffledNames[i % shuffledNames.length]
      requests.push({
        id: `fr-${i + 1}`,
        type: 'follow_request',
        users: [
          {
            id: `fr-user-${i}`,
            username: name,
            avatar: `https://picsum.photos/id/${getRandomImageId()}/200/200`,
          },
        ],
        text: 'wants to follow you',
        timestamp: i === 0 ? '1h' : `${i + 1}h`,
        read: false,
      })
    }

    return requests
  },
}
