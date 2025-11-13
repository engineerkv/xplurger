import { useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTrending, useVideoPlayback } from '../../hooks'
import { PageHeader } from '../../components/layout'
import CachedImage from '../../components/shared/CachedImage'
import CachedVideo from '../../components/shared/CachedVideo'
import { formatCompactNumber } from '../../utils/formatNumber'
import './index.css'

interface TrendingVideoItemProps {
  post: {
    id: string
    media?: Array<{ url: string; type: string }>
    image?: string
    avatar: string
    username: string
    isVerified?: boolean
    caption?: string
    likes: number
    comments: number
  }
  onClick: (postId: string) => void
}

const TrendingVideoItem = ({ post, onClick }: TrendingVideoItemProps) => {
  const videoRef = useRef<HTMLVideoElement>(null)
  const videoUrl = post.media?.[0]?.url || post.image || ''
  useVideoPlayback(videoRef, true, true)

  return (
    <div className="video-item" onClick={() => onClick(post.id)}>
      <div className="video-thumbnail">
        <CachedVideo
          ref={videoRef}
          src={videoUrl}
          muted
          loop
          playsInline
          className="thumbnail-video"
          preload="metadata"
        />
        <div className="play-button-overlay">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="white">
            <circle cx="12" cy="12" r="10" fill="rgba(0, 0, 0, 0.5)" />
            <path d="M10 8l6 4-6 4V8z" fill="white" />
          </svg>
        </div>
        <div className="video-info-overlay">
          <div className="video-views">{formatCompactNumber(post.likes)} views</div>
        </div>
        <div className="video-hover-overlay">
          <div className="video-hover-stats">
            <div className="hover-stat-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
              <span>{formatCompactNumber(post.likes)}</span>
            </div>
            <div className="hover-stat-item">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              <span>{formatCompactNumber(post.comments)}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="video-details">
        <div className="video-user-info">
          <CachedImage src={post.avatar} alt={post.username} className="video-avatar" width={32} height={32} />
          <div className="video-user-details">
            <div className="video-username-row">
              <span className="video-username">{post.username}</span>
              {post.isVerified && (
                <span className="verified-badge-small" title="Verified">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <circle cx="6" cy="6" r="6" fill="#0095f6" />
                    <path
                      d="M4 6L5.5 7.5L8 5"
                      stroke="white"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              )}
            </div>
            {post.caption && <div className="video-caption">{post.caption}</div>}
          </div>
        </div>
      </div>
    </div>
  )
}

const TrendingPage = () => {
  const navigate = useNavigate()
  const { posts, loading } = useTrending()

  const handleVideoClick = (postId: string) => {
    navigate(`/comments/${postId}`)
  }

  if (loading) {
    return (
      <div className="trending-page">
        <PageHeader title="Trending" />
        <div className="trending-grid">
          {[...Array(9)].map((_, i) => (
            <div key={i} className="video-item-skeleton">
              <div className="skeleton-thumbnail" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="trending-page">
      <PageHeader title="Trending" />
      <div className="trending-grid">
        {posts.map(post => (
          <TrendingVideoItem key={post.id} post={post} onClick={handleVideoClick} />
        ))}
      </div>
    </div>
  )
}

export default TrendingPage

