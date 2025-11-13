import type { SuggestedUser } from '../store/slices/suggestionsSlice'
import {
  SUGGESTION_USERNAMES,
  FOLLOWED_BY_NAMES,
  getRandomImageId,
  getRandomItem,
} from '../constants/data'

/**
 * Service for suggestions-related API calls
 * All data comes from constants files
 */

export const suggestionsService = {
  /**
   * Fetch suggested users
   */
  async fetchSuggestions(): Promise<SuggestedUser[]> {
    await new Promise(resolve => setTimeout(resolve, 300))

    const suggestions: SuggestedUser[] = []

    // Generate 5-8 random suggestions
    const suggestionCount = Math.floor(Math.random() * 4) + 5

    for (let i = 0; i < suggestionCount; i++) {
      const userName = SUGGESTION_USERNAMES[i % SUGGESTION_USERNAMES.length]
      suggestions.push({
        id: `suggestion-${i + 1}`,
        username: userName.toLowerCase().replace(/\s+/g, '_'),
        avatar: `https://picsum.photos/id/${getRandomImageId()}/200/200`,
        followedBy: Math.random() < 0.6 ? getRandomItem(FOLLOWED_BY_NAMES) : undefined,
      })
    }

    return suggestions
  },
}
