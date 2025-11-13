import type { Post, MediaItem } from '../store/slices/postsSlice'
import {
  VIDEO_URLS,
  LOCATIONS,
  AD_BRANDS,
  POST_USERNAMES,
  REAL_NAMES,
  POST_CAPTIONS,
  HASHTAGS,
  AD_CAPTIONS,
  LIKED_BY_NAMES,
  getRandomImageId,
  getRandomItem,
} from '../constants/data'

/**
 * Service for posts-related API calls
 * All data comes from constants files
 */

export const postsService = {
  /**
   * Fetch all posts
   */
  async fetchPosts(): Promise<Post[]> {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500))

    const posts: Post[] = []

    // Create 30 posts - mix of regular, explurged, and ad posts
    for (let i = 0; i < 30; i++) {
      // Determine post type: 60% regular, 25% explurged, 15% ad
      const postTypeRoll = Math.random()
      let postType: 'regular' | 'explurged' | 'ad' = 'regular'
      if (postTypeRoll < 0.15) {
        postType = 'ad'
      } else if (postTypeRoll < 0.4) {
        postType = 'explurged'
      }

      const isAd = postType === 'ad'
      const isExplurged = postType === 'explurged'
      
      const username = isAd ? getRandomItem(AD_BRANDS) : getRandomItem(POST_USERNAMES)
      
      // Get real name for display (use brand name for ads, real name for others)
      let name: string | undefined
      if (isAd) {
        // For ads, use the brand name as display name
        name = username
      } else {
        // For regular posts, use a real name (exclude brand names)
        name = getRandomItem(REAL_NAMES.filter(n => !AD_BRANDS.includes(n)))
      }
      
      // Get location for explurged posts
      const location = isExplurged ? getRandomItem(LOCATIONS) : undefined
      
      // Always generate a caption for every post with rich content
      let caption = getRandomItem(POST_CAPTIONS)
      const hashtags = getRandomItem(HASHTAGS)
      
      // Customize captions for different post types with longer content
      if (isExplurged && location) {
        const baseCaption = getRandomItem(POST_CAPTIONS)
        caption = `Just explurged at ${location.name}! An amazing experience that I'll never forget. ${baseCaption} This place has incredible architecture and rich cultural heritage that dates back centuries. The local traditions here are fascinating, and the people are so welcoming and warm. Walking through the streets, I could feel the history and stories embedded in every corner. The food here is absolutely incredible - authentic flavors that you can't find anywhere else. The atmosphere is electric yet peaceful, creating the perfect balance for exploration. Definitely a must-visit destination for anyone looking to explore authentic experiences and immerse themselves in local culture. The memories I've made here will stay with me forever. ${hashtags}`
      } else if (isAd) {
        // Special captions for ad posts (from constants)
        if (username in AD_CAPTIONS) {
          caption = AD_CAPTIONS[username as keyof typeof AD_CAPTIONS]
        } else {
          const baseCaption = getRandomItem(POST_CAPTIONS)
          caption = `We're back with exciting updates that we can't wait to share with you! ${baseCaption} Check out our latest collection and discover amazing deals that you won't want to miss. Our products are designed with quality and innovation in mind, crafted to meet your needs and exceed your expectations. We've spent countless hours perfecting every detail, ensuring that you get the best experience possible. Join thousands of satisfied customers who trust our brand and have made us part of their daily lives. Your support means everything to us, and we're constantly working to bring you new and improved offerings. Don't miss out on this opportunity to experience the best that we have to offer! ${hashtags}`
        }
      } else {
        // For regular posts, always include hashtags and ensure rich content
        caption = `${caption} ${hashtags}`
      }
      
      const likedBy = Math.random() < 0.4 ? getRandomItem(LIKED_BY_NAMES) : undefined
      
      // Generate realistic timestamps
      let timestamp: string
      
      // For ads, use shorter timestamps (like "52 mins ago")
      if (isAd) {
        timestamp = `${Math.floor(Math.random() * 60) + 1} mins ago`
      } else if (i < 5) {
        timestamp = `${i + 1} hour${i !== 0 ? 's' : ''} ago`
      } else if (i < 15) {
        timestamp = `${i - 4} day${i - 4 !== 1 ? 's' : ''} ago`
      } else {
        // For older posts, use date format like "19 Oct 25"
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
        const day = Math.floor(Math.random() * 28) + 1
        const month = getRandomItem(months)
        const year = '25'
        timestamp = `${day} ${month} ${year}`
      }

      // Generate media based on post type:
      // 1. Regular posts: Multiple images/videos with carousel (2-5 items)
      // 2. Explurged posts: NO media (only map)
      // 3. Ad posts: Single image only (no carousel, no video)
      const media: MediaItem[] = []

      if (isExplurged) {
        // Explurged posts: No media items, only map
        // media array stays empty
      } else if (isAd) {
        // Ad posts: Single image only
        media.push({
          url: `https://picsum.photos/id/${getRandomImageId()}/800/1000`,
          type: 'image',
        })
      } else {
        // Regular posts: Carousel with multiple images/videos (2-5 items)
        const mediaCount = Math.floor(Math.random() * 4) + 2 // 2-5 items
        
        for (let j = 0; j < mediaCount; j++) {
          // 30% chance of video in carousel
          const isVideo = Math.random() < 0.3

          const mediaItem: MediaItem = {
            url: isVideo
              ? getRandomItem(VIDEO_URLS)
              : `https://picsum.photos/id/${getRandomImageId()}/800/1000`,
            type: isVideo ? 'video' : 'image',
          }

          // Add overlay text to first item of some posts (15% chance)
          if (j === 0 && Math.random() < 0.15) {
            mediaItem.overlayText = {
              line1: getRandomItem(['Amazing View', 'Beautiful Sunset', 'Incredible Experience', 'Travel Goals']),
              line2: getRandomItem(['Must Visit', 'Highly Recommended', 'Bucket List', 'Wanderlust']),
            }
          }

          media.push(mediaItem)
        }
      }

      // Determine if post has video (for music display)
      // Only regular posts can have videos
      const hasVideo = !isExplurged && !isAd && media.some(m => m.type === 'video')

      const post: Post = {
        id: `post-${i + 1}`,
        type: postType,
        username: username, // Keep username for internal use
        name: name, // Display name shown in captions
        avatar: `https://picsum.photos/id/${getRandomImageId()}/200/200`,
        isVerified: isAd ? true : Math.random() < 0.2, // Ads are always verified, 20% others
        timestamp: timestamp,
        music: hasVideo ? `Original sound - ${username}` : undefined,
        media: media,
        likes: isAd 
          ? Math.floor(Math.random() * 5000) + 100  // Ads have lower engagement
          : isExplurged
          ? Math.floor(Math.random() * 8000) + 50   // Explurged posts have good engagement
          : Math.floor(Math.random() * 15000) + 20, // Regular posts vary widely
        comments: Math.floor(Math.random() * 500) + 1,
        isLiked: Math.random() < 0.2, // 20% chance user has liked it
        likeLevel: 0, // Initialize like level to 0
        likedBy: likedBy,
        caption: caption,
        // Legacy support
        image: media[0]?.url,
        isVideo: hasVideo,
        overlayText: media[0]?.overlayText,
        // Ad fields
        isSponsored: isAd,
        adLabel: isAd ? 'Sponsored' : undefined,
        // Explurged fields
        location: location,
        miles: isExplurged ? Math.floor(Math.random() * 5000) + 100 : undefined,
        explurgedCount: isExplurged ? Math.floor(Math.random() * 500) + 10 : undefined,
      }

      posts.push(post)
    }

    return posts
  },

  /**
   * Fetch a single post by ID
   */
  async fetchPostById(id: string): Promise<Post | null> {
    await new Promise(resolve => setTimeout(resolve, 300))
    const posts = await this.fetchPosts()
    return posts.find(p => p.id === id) || null
  },

  /**
   * Like a post
   */
  async likePost(_postId: string): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 200))
    return true
  },

  /**
   * Unlike a post
   */
  async unlikePost(_postId: string): Promise<boolean> {
    await new Promise(resolve => setTimeout(resolve, 200))
    return true
  },
}
