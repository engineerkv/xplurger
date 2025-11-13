import { useState, useRef, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { FcLike, FcLikePlaceholder } from 'react-icons/fc'
import { usePosts, useUser } from '../../hooks'
import { useVideoPlayback } from '../../hooks'
import CachedImage from '../../components/shared/CachedImage'
import CachedVideo from '../../components/shared/CachedVideo'
import ShareModal from '../../components/features/posts/ShareModal'
import { formatCompactNumber } from '../../utils/formatNumber'
import { renderRichText } from '../../utils/richText'
import './index.css'

interface Comment {
  id: string
  username: string
  avatar: string
  text: string
  timestamp: string
  likes: number
  isLiked: boolean
  replies?: Comment[]
}

const CommentsPage = () => {
  const navigate = useNavigate()
  const { postId } = useParams<{ postId: string }>()
  const { posts, incrementLikeLevel } = usePosts()
  const { user } = useUser()
  const [commentText, setCommentText] = useState('')
  const [comments, setComments] = useState<Comment[]>([])
  const [isShareModalOpen, setIsShareModalOpen] = useState(false)
  const commentsEndRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const post = posts.find(p => p.id === postId)
  const likeLevel = post?.likeLevel ?? 0
  
  // Check if this is a trending post and get navigation
  const isTrendingPost = postId?.startsWith('trending-')
  const trendingPosts = isTrendingPost ? posts.filter(p => p.id.startsWith('trending-')) : []
  const currentTrendingIndex = isTrendingPost ? trendingPosts.findIndex(p => p.id === postId) : -1
  const hasPreviousTrending = currentTrendingIndex > 0
  const hasNextTrending = currentTrendingIndex >= 0 && currentTrendingIndex < trendingPosts.length - 1
  const previousTrendingPost = hasPreviousTrending ? trendingPosts[currentTrendingIndex - 1] : null
  const nextTrendingPost = hasNextTrending ? trendingPosts[currentTrendingIndex + 1] : null

  // Generate dummy comments if post exists
  useEffect(() => {
    if (post) {
      const dummyComments: Comment[] = [
        {
          id: 'c1',
          username: 'comment_user_1',
          avatar: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
          text: '🔥🔥🔥',
          timestamp: '2h',
          likes: 1,
          isLiked: false,
          replies: [
            {
              id: 'r1',
              username: 'reply_user_1',
              avatar: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
              text: 'So true!',
              timestamp: '1h',
              likes: 0,
              isLiked: false,
            },
          ],
        },
        {
          id: 'c2',
          username: 'comment_user_2',
          avatar: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
          text: 'Amazing! Keep it up 💯',
          timestamp: '2h',
          likes: 1,
          isLiked: false,
        },
        {
          id: 'c3',
          username: 'comment_user_3',
          avatar: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
          text: 'Love this! ❤️',
          timestamp: '3h',
          likes: 0,
          isLiked: false,
        },
      ]
      setComments(dummyComments)
    }
  }, [post])

  useEffect(() => {
    commentsEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [comments])

  const handleAddComment = () => {
    if (!commentText.trim() || !user) return

    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      username: user.username,
      avatar: user.avatar,
      text: commentText,
      timestamp: 'now',
      likes: 0,
      isLiked: false,
    }

    setComments([...comments, newComment])
    setCommentText('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleAddComment()
    }
  }

  const toggleCommentLike = (commentId: string) => {
    setComments(prev =>
      prev.map(comment => {
        if (comment.id === commentId) {
          return {
            ...comment,
            isLiked: !comment.isLiked,
            likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1,
          }
        }
        return comment
      })
    )
  }

  if (!post) {
    return (
      <div className="comments-page-overlay">
        <div className="comments-empty">Post not found</div>
      </div>
    )
  }

  // Get the first media item from the post, or fallback to legacy image/video
  const currentMedia = post.media && post.media.length > 0
    ? post.media[0]
    : { url: post.image || '', type: post.isVideo ? 'video' : 'image' }
  const isVideo = currentMedia.type === 'video'
  const mediaUrl = currentMedia.url || post.image || ''

  // Use video playback hook for viewport-based playback
  useVideoPlayback(videoRef, isVideo, true)

  // Ensure video plays when component mounts or post changes
  useEffect(() => {
    if (isVideo && videoRef.current) {
      const video = videoRef.current
      
      // Handle video load and play
      const handleCanPlay = () => {
        if (video.paused) {
          video.play().catch(() => {
            // Autoplay failed, will be handled by user interaction
          })
        }
      }
      
      // If video is already loaded, try to play immediately
      if (video.readyState >= 2) {
        handleCanPlay()
      } else {
        video.addEventListener('canplay', handleCanPlay, { once: true })
      }
      
      // Small delay fallback to ensure video plays
      const timer = setTimeout(() => {
        if (video.paused && video.readyState >= 2) {
          video.play().catch(() => {
            // Autoplay failed, will be handled by user interaction
          })
        }
      }, 200)
      
      return () => {
        clearTimeout(timer)
        video.removeEventListener('canplay', handleCanPlay)
      }
    }
  }, [isVideo, postId, mediaUrl])

  return (
    <div className="comments-page-overlay">
      {/* Close button at top right */}
      <button
        className="comments-close-button"
        onClick={() => navigate('/')}
        aria-label="Close"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      <div className="comments-container">
        {/* Left Panel - Media Section */}
        <div className="comments-media-panel">
          {/* Previous button on left edge */}
          {isTrendingPost && hasPreviousTrending && (
            <button
              className="trending-nav-button trending-nav-prev"
              onClick={() => previousTrendingPost && navigate(`/comments/${previousTrendingPost.id}`)}
              aria-label="Previous video"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
          )}

          <div className="comments-media-wrapper">
            {isVideo ? (
              <CachedVideo
                ref={videoRef}
                src={mediaUrl}
                className="comments-media"
                muted
                loop
                playsInline
                autoPlay
                preload="auto"
              />
            ) : (
              <CachedImage src={mediaUrl} alt={post.name || post.username} className="comments-media" priority />
            )}
          </div>

          {/* Next button on right edge */}
          {isTrendingPost && hasNextTrending && (
            <button
              className="trending-nav-button trending-nav-next"
              onClick={() => nextTrendingPost && navigate(`/comments/${nextTrendingPost.id}`)}
              aria-label="Next video"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          )}
        </div>

        {/* Right Panel - Comments Section */}
        <div className="comments-details-panel">
          {/* Post Header */}
          <div className="comments-post-header">
            <div className="comments-user-info">
              <CachedImage 
                src={post.avatar} 
                alt={post.name || post.username} 
                className="comments-avatar" 
                width={32} 
                height={32} 
                priority 
              />
              <div className="comments-user-details">
                <div className="comments-username-row">
                  <span className="comments-username">{post.name || post.username}</span>
                  {post.isVerified && (
                    <span className="verified-badge" title="Verified">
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
                {post.music && (
                  <div className="comments-music">{post.music}</div>
                )}
              </div>
            </div>
            <button className="comments-follow-button">Follow</button>
          </div>

          {/* Comments List */}
          <div className="comments-list-container">
            {post.caption && (
              <div className="comment-item">
                <CachedImage 
                  src={post.avatar} 
                  alt={post.name || post.username} 
                  className="comment-avatar" 
                  width={32} 
                  height={32} 
                />
                <div className="comment-content">
                  <div className="comment-text">
                    <span className="comment-username">{post.name || post.username}</span>{' '}
                    {renderRichText(post.caption)}
                  </div>
                  <div className="comment-meta">
                    <span className="comment-time">{post.timestamp}</span>
                  </div>
                </div>
              </div>
            )}

            {comments.map(comment => (
              <div key={comment.id} className="comment-item">
                <CachedImage src={comment.avatar} alt={comment.username} className="comment-avatar" width={32} height={32} />
                <div className="comment-content">
                  <div className="comment-text">
                    <span className="comment-username">{comment.username}</span> {comment.text}
                  </div>
                  <div className="comment-meta">
                    <span className="comment-time">{comment.timestamp}</span>
                    {comment.likes > 0 && (
                      <>
                        <span className="comment-separator">·</span>
                        <span className="comment-likes">{formatCompactNumber(comment.likes)} likes</span>
                      </>
                    )}
                  </div>
                  <div className="comment-actions">
                    <button className="comment-reply-button">Reply</button>
                    {comment.replies && comment.replies.length > 0 && (
                      <button className="view-replies-button">
                        View replies ({comment.replies.length})
                      </button>
                    )}
                  </div>
                </div>
                <button
                  className={`comment-like-button ${comment.isLiked ? 'liked' : ''}`}
                  onClick={() => toggleCommentLike(comment.id)}
                  aria-label="Like comment"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill={comment.isLiked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </button>
              </div>
            ))}
            <div ref={commentsEndRef} />
          </div>

          {/* Engagement Section */}
          <div className="comments-engagement">
            <div className="comments-engagement-buttons">
              <div className="like-buttons-group">
                <button
                  className={`engagement-button like-button ${likeLevel >= 1 ? 'liked' : ''}`}
                  onClick={() => incrementLikeLevel?.(post.id)}
                  aria-label="Like"
                >
                  {likeLevel >= 1 ? <FcLike size={22} /> : <FcLikePlaceholder size={22} />}
                </button>
                <button
                  className={`engagement-button like-button ${likeLevel >= 2 ? 'liked' : ''}`}
                  onClick={() => incrementLikeLevel?.(post.id)}
                  aria-label="Like"
                >
                  {likeLevel >= 2 ? <FcLike size={22} /> : <FcLikePlaceholder size={22} />}
                </button>
                <button
                  className={`engagement-button like-button ${likeLevel >= 3 ? 'liked' : ''}`}
                  onClick={() => incrementLikeLevel?.(post.id)}
                  aria-label="Like"
                >
                  {likeLevel >= 3 ? <FcLike size={22} /> : <FcLikePlaceholder size={22} />}
                </button>
              </div>
              <button className="engagement-button" aria-label="Comment">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </button>
              <button className="engagement-button" onClick={() => setIsShareModalOpen(true)} aria-label="Share">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              </button>
            </div>
            <div className="comments-likes-info">
              {post.likedBy ? (
                <div className="likes-info-text">
                  Liked by <span className="liked-by-username">{post.likedBy}</span> and{' '}
                  <span className="likes-count-link">others</span>
                </div>
              ) : post.likes > 0 ? (
                <div className="likes-count">{formatCompactNumber(post.likes)} likes</div>
              ) : null}
              {post.timestamp && (
                <div className="post-date">{post.timestamp}</div>
              )}
            </div>
          </div>

          {/* Add Comment Input */}
          <div className="comments-input-section">
            <div className="comments-input-wrapper">
              <button className="emoji-button" aria-label="Emoji">
                😊
              </button>
              <input
                type="text"
                className="comments-input"
                placeholder="Add a comment..."
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                onKeyPress={handleKeyPress}
              />
              <button
                className={`post-button ${commentText.trim() ? 'active' : ''}`}
                onClick={handleAddComment}
                disabled={!commentText.trim()}
              >
                Post
              </button>
            </div>
          </div>
        </div>
      </div>
      <ShareModal isOpen={isShareModalOpen} onClose={() => setIsShareModalOpen(false)} postId={postId} />
    </div>
  )
}

export default CommentsPage
