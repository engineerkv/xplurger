/**
 * Notification-related constants
 */

import { REAL_NAMES } from './users'

// Notification types
export const NOTIFICATION_TYPES: Array<'story_like' | 'post_like' | 'comment' | 'mention'> = [
  'story_like',
  'post_like',
  'comment',
  'mention',
]

// Notification text templates
export const NOTIFICATION_TEXTS: {
  [key in 'story_like' | 'post_like' | 'comment' | 'mention']: (names: string[]) => string
} = {
  story_like: (names) =>
    names.length > 2
      ? `${names[0]}, ${names[1]} and ${names.length - 2} others liked your story`
      : `${names[0]} liked your story`,
  post_like: (names) =>
    names.length > 1
      ? `${names[0]}, ${names[1]} and others liked your post`
      : `${names[0]} and others liked your post`,
  comment: (names) => `${names[0]} commented on your post`,
  mention: (names) => `${names[0]} mentioned you in a post`,
}

// Use real names for notifications
export const NOTIFICATION_USER_NAMES = REAL_NAMES

