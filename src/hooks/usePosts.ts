import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import { setPosts, setLoading, setError, toggleLike, addLikes, incrementLikeLevel } from '../store/slices/postsSlice'
import { postsService } from '../services'

/**
 * Custom hook for posts feature
 * Handles posts state and operations
 */
export const usePosts = () => {
  const dispatch = useAppDispatch()
  const { posts, loading, error, isInitialized } = useAppSelector(state => state.posts)

  useEffect(() => {
    // Only load if data hasn't been initialized yet
    if (!isInitialized && !loading) {
      const loadPosts = async () => {
        dispatch(setLoading(true))
        try {
          const fetchedPosts = await postsService.fetchPosts()
          dispatch(setPosts(fetchedPosts))
        } catch (err) {
          dispatch(setError(err instanceof Error ? err.message : 'Failed to load posts'))
        }
      }

      loadPosts()
    }
  }, [dispatch, isInitialized, loading])

  const handleToggleLike = async (postId: string) => {
    const post = posts.find(p => p.id === postId)
    if (!post) return

    dispatch(toggleLike(postId))

    try {
      if (post.isLiked) {
        await postsService.unlikePost(postId)
      } else {
        await postsService.likePost(postId)
      }
    } catch (err) {
      // Revert on error
      dispatch(toggleLike(postId))
      dispatch(setError('Failed to update like'))
    }
  }

  const handleAddLikes = async (postId: string, count: number) => {
    dispatch(addLikes({ postId, count }))

    try {
      // Simulate API call - in real app, you'd call postsService.addLikes(postId, count)
      await Promise.resolve()
    } catch (err) {
      // Revert on error
      dispatch(addLikes({ postId, count: -count }))
      dispatch(setError('Failed to add likes'))
    }
  }

  const handleIncrementLikeLevel = async (postId: string) => {
    dispatch(incrementLikeLevel(postId))

    try {
      // Simulate API call
      await Promise.resolve()
    } catch (err) {
      // Revert on error - would need to track previous state
      dispatch(setError('Failed to update like level'))
    }
  }

  return {
    posts,
    loading,
    error,
    toggleLike: handleToggleLike,
    addLikes: handleAddLikes,
    incrementLikeLevel: handleIncrementLikeLevel,
  }
}

