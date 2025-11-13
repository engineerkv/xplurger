import { describe, expect, it } from 'vitest'

import trendingReducer, {
  incrementLikeLevel,
  setTrendingPosts,
} from '../store/slices/trendingSlice'
import type { Post } from '../store/slices/postsSlice'

const createTrendingPost = (overrides: Partial<Post> = {}): Post => ({
  id: 'trending-1',
  username: 'travel_guru',
  name: 'Ava Johnson',
  avatar: 'https://picsum.photos/id/2/200/200',
  timestamp: '1h',
  media: [
    {
      url: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
      type: 'video',
    },
  ],
  likes: 200,
  comments: 25,
  isLiked: false,
  likeLevel: 0,
  caption: 'Sunset vibes in Bali 🌅',
  ...overrides,
})

describe('trendingSlice', () => {
  it('sets trending posts and marks slice as initialized', () => {
    const initialState = trendingReducer(undefined, { type: '@@INIT' })

    const nextState = trendingReducer(initialState, setTrendingPosts([createTrendingPost()]))

    expect(nextState.posts).toHaveLength(1)
    expect(nextState.isInitialized).toBe(true)
    expect(nextState.loading).toBe(false)
    expect(nextState.error).toBeNull()
  })

  it('increments like level in trending posts', () => {
    const initialState = trendingReducer(undefined, { type: '@@INIT' })
    const withPost = trendingReducer(initialState, setTrendingPosts([createTrendingPost()]))

    const afterClick = trendingReducer(withPost, incrementLikeLevel('trending-1'))
    expect(afterClick.posts[0].likeLevel).toBe(1)
    expect(afterClick.posts[0].likes).toBe(201)
  })
})


