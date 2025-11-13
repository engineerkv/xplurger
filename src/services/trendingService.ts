import type { Post, MediaItem } from '../store/slices/postsSlice'
import {
  VIDEO_URLS,
  TRENDING_USERNAMES,
  TRENDING_CAPTIONS,
  REAL_NAMES,
  getRandomImageId,
  getRandomItem,
} from '../constants/data'

/**
 * Service for trending videos
 * All data comes from constants files
 */

export const trendingService = {
  /**
   * Fetch trending videos
   */
  async fetchTrendingVideos(): Promise<Post[]> {
    await new Promise(resolve => setTimeout(resolve, 300))

    const posts: Post[] = []

    // Generate 30 trending videos
    for (let i = 0; i < 30; i++) {
      const username = getRandomItem(TRENDING_USERNAMES)
      const realName = getRandomItem(REAL_NAMES)
      const caption = getRandomItem(TRENDING_CAPTIONS)
      const videoUrl = getRandomItem(VIDEO_URLS)

      const media: MediaItem[] = [
        {
          url: videoUrl,
          type: 'video',
        },
      ]

      const post: Post = {
        id: `trending-${i + 1}`,
        username: username,
        name: realName, // Use real name for display
        avatar: `https://picsum.photos/id/${getRandomImageId()}/200/200`,
        isVerified: Math.random() < 0.15, // 15% verified
        timestamp: i < 10 ? `${i + 1}h` : i < 20 ? `${i - 9}d` : `${Math.floor((i - 19) / 7) + 1}w`,
        music: `Original sound - ${realName}`,
        media: media,
        likes: Math.floor(Math.random() * 100000) + 1000,
        comments: Math.floor(Math.random() * 5000) + 50,
        isLiked: false,
        likeLevel: 0,
        caption: caption,
        // Legacy support
        image: videoUrl,
        isVideo: true,
      }

      posts.push(post)
    }

    return posts
  },
}
