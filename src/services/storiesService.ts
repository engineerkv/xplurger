import type { Story } from '../store/slices/storiesSlice'
import { STORY_USERNAMES, getRandomImageId } from '../constants/data'

/**
 * Service for stories-related API calls
 * All data comes from constants files
 */

export const storiesService = {
  /**
   * Fetch all stories
   */
  async fetchStories(): Promise<Story[]> {
    await new Promise(resolve => setTimeout(resolve, 300))

    const stories: Story[] = []

    // Generate 8-12 random stories
    const storyCount = Math.floor(Math.random() * 5) + 8

    for (let i = 0; i < storyCount; i++) {
      const userName = STORY_USERNAMES[i % STORY_USERNAMES.length]
      stories.push({
        id: `story-${i + 1}`,
        username: userName.toLowerCase().replace(/\s+/g, '_'),
        avatar: `https://picsum.photos/id/${getRandomImageId()}/200/200`,
      })
    }

    return stories
  },
}
