import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { usePosts } from '../../hooks'
import PostItem from '../../components/features/posts/Post'
import { PageHeader } from '../../components/layout'
import { preloadNextPageMedia } from '../../utils/mediaCache'
import './index.css'

const HomePage = () => {
  const navigate = useNavigate()
  const { posts, incrementLikeLevel } = usePosts()

  const handleComment = (postId: string) => {
    navigate(`/comments/${postId}`)
  }

  // Preload next page media for better performance
  useEffect(() => {
    if (posts.length > 0) {
      const nextPageMedia = posts.slice(5, 10).flatMap(post => 
        post.media?.map(m => m.url) || []
      )
      preloadNextPageMedia(nextPageMedia)
    }
  }, [posts])

  return (
    <div className="home-page">
      <PageHeader title="Home" />
      <div className="posts-feed">
        {posts.map(post => (
          <PostItem key={post.id} post={post} onIncrementLikeLevel={incrementLikeLevel} onComment={handleComment} />
        ))}
      </div>
    </div>
  )
}

export default HomePage
