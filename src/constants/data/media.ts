/**
 * Media-related constants
 * Video URLs, image URLs, and media resources
 */

export const VIDEO_URLS = [
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.webm',
  'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/friday.mp4',
  'https://cdn.pixabay.com/video/2017/05/06/9005-216332135_tiny.mp4',
  'https://cdn.pixabay.com/video/2016/06/27/3608-172488324_tiny.mp4',
  'https://cdn.pixabay.com/video/2020/01/31/31822-389009323_tiny.mp4',
  'https://cdn.pixabay.com/video/2019/10/25/28294-369325253_tiny.mp4',
  'https://cdn.pixabay.com/video/2015/08/10/247-135870134_tiny.mp4',
  'https://cdn.pixabay.com/video/2020/03/27/34411-402333375_tiny.mp4',
  'https://cdn.pixabay.com/video/2015/10/19/1109-142930240_tiny.mp4',
]

// Helper to get random Picsum photo ID (1-50 only)
// This will reuse IDs 1-50 for better caching and consistency
export const getRandomImageId = () => Math.floor(Math.random() * 50) + 1

// Helper to get a cycling image ID (for better distribution)
let imageIdCounter = 0
export const getCyclingImageId = () => {
  imageIdCounter = (imageIdCounter % 50) + 1
  return imageIdCounter
}

// Helper to get random item from array
export const getRandomItem = <T>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)]

