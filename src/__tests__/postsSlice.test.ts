import { describe, expect, it } from 'vitest'

import postsReducer, { incrementLikeLevel, setPosts } from '../store/slices/postsSlice'
import type { Post } from '../store/slices/postsSlice'

const createPost = (overrides: Partial<Post> = {}): Post => ({
  id: 'post-1',
  username: 'travel_guru',
  name: 'Ava Johnson',
  avatar: 'https://picsum.photos/id/1/200/200',
  timestamp: '1h',
  media: [],
  likes: 100,
  comments: 10,
  isLiked: false,
  likeLevel: 0,
  caption: 'Exploring the mountains!',
  ...overrides,
})

describe('postsSlice', () => {
  it('stores posts and marks the slice as initialized', () => {
    const initialState = postsReducer(undefined, { type: '@@INIT' })
    const posts = [createPost(), createPost({ id: 'post-2' })]

    const nextState = postsReducer(initialState, setPosts(posts))

    expect(nextState.posts).toHaveLength(2)
    expect(nextState.posts[0].id).toBe('post-1')
    expect(nextState.isInitialized).toBe(true)
    expect(nextState.loading).toBe(false)
    expect(nextState.error).toBeNull()
  })

  it('cycles like levels using incrementLikeLevel', () => {
    const initialState = postsReducer(undefined, { type: '@@INIT' })
    const stateWithPost = postsReducer(initialState, setPosts([createPost()]))

    const afterFirstClick = postsReducer(stateWithPost, incrementLikeLevel('post-1'))
    expect(afterFirstClick.posts[0].likeLevel).toBe(1)
    expect(afterFirstClick.posts[0].likes).toBe(101)
    expect(afterFirstClick.posts[0].isLiked).toBe(true)

    const afterSecondClick = postsReducer(afterFirstClick, incrementLikeLevel('post-1'))
    expect(afterSecondClick.posts[0].likeLevel).toBe(2)
    expect(afterSecondClick.posts[0].likes).toBe(103)

    const afterThirdClick = postsReducer(afterSecondClick, incrementLikeLevel('post-1'))
    expect(afterThirdClick.posts[0].likeLevel).toBe(3)
    expect(afterThirdClick.posts[0].likes).toBe(106)

    const afterFourthClick = postsReducer(afterThirdClick, incrementLikeLevel('post-1'))
    expect(afterFourthClick.posts[0].likeLevel).toBe(0)
    expect(afterFourthClick.posts[0].likes).toBe(100)
    expect(afterFourthClick.posts[0].isLiked).toBe(false)
  })
})


