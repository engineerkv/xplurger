/**
 * Message-related constants
 */

import { REAL_NAMES } from './users'

export const MESSAGE_TEMPLATES = [
  'Hey! How are you doing?',
  'Thanks for the message!',
  'That sounds great!',
  "Let me know when you're free",
  'See you soon!',
  'What are you up to?',
  'Just checking in',
  "Hope you're having a great day!",
  "Can't wait to catch up",
  'Thanks for everything!',
  'How was your day?',
  'That sounds interesting!',
  "Let's plan something soon",
  'I had a great time!',
  'Looking forward to it!',
]

export const MESSAGE_TIMESTAMPS = ['46m', '1h', '2h', '3h', '1d', '2d', '3d', '1w']

// Use real names for message users
export const MESSAGE_USER_NAMES = REAL_NAMES.slice(0, 8)
