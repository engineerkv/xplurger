import { memo, useState, useRef, useEffect } from 'react'
import { FcLike, FcLikePlaceholder } from 'react-icons/fc'
import type { Post as PostType } from '../../../../store/slices/postsSlice'
import { useVideoPlayback } from '../../../../hooks'
import CachedImage from '../../../shared/CachedImage'
import CachedVideo from '../../../shared/CachedVideo'
import ShareModal from '../ShareModal'
import { renderRichText } from '../../../../utils/richText'
import { formatCompactNumber } from '../../../../utils/formatNumber'
import './index.css'

interface PostProps {
  post: PostType
  onIncrementLikeLevel?: (postId: string) => void
  onComment?: (postId: string) => void
}

const Post = memo(({ post, onIncrementLikeLevel, onComment }: PostProps) => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isMuted, setIsMuted] = useState(true)
  const [touchStart, setTouchStart] = useState(0)
  const [touchEnd, setTouchEnd] = useState(0)
  const [isShareModalOpen, setIsShareModalOpen] = useState(false)
  const [isCaptionExpanded, setIsCaptionExpanded] = useState(false)
  const videoRefs = useRef<{ [key: number]: HTMLVideoElement | null }>({})
  const containerRef = useRef<HTMLDivElement>(null)
  
  // Caption truncation logic
  const MAX_CAPTION_LENGTH = 150
  const shouldTruncate = post.caption ? post.caption.length > MAX_CAPTION_LENGTH : false
  const displayCaption = shouldTruncate && !isCaptionExpanded && post.caption
    ? post.caption.substring(0, MAX_CAPTION_LENGTH) + '...'
    : post.caption || ''
  
  // Get like level (0, 1, 2, or 3)
  const likeLevel = post.likeLevel ?? 0

  // Support both new media array and legacy image/video format
  const mediaItems = post.media || [
    {
      url: post.image || '',
      type: post.isVideo ? 'video' : 'image',
      overlayText: post.overlayText,
    },
  ]

  const currentMedia = mediaItems[currentIndex]
  const hasMultipleMedia = mediaItems.length > 1
  const currentVideoRef = useRef<HTMLVideoElement | null>(null)
  const postType = post.type || 'regular'
  const isExplurged = postType === 'explurged'
  const isAd = postType === 'ad' || post.isSponsored

  // Update current video ref when index changes
  useEffect(() => {
    currentVideoRef.current = videoRefs.current[currentIndex] || null
  }, [currentIndex])

  // Use video playback hook for viewport-based playback
  const { toggleMute, setMuted } = useVideoPlayback(
    currentVideoRef as React.RefObject<HTMLVideoElement | null>,
    currentMedia?.type === 'video',
    currentIndex === 0 || hasMultipleMedia // Only auto-play if it's the first slide or in carousel
  )

  // Handle video autoplay when carousel changes
  useEffect(() => {
    if (currentMedia?.type === 'video') {
      const video = videoRefs.current[currentIndex]
      if (video) {
        video.currentTime = 0
        // Video will be played by Intersection Observer if in viewport
      }
    }
  }, [currentIndex, currentMedia?.type])

  // Sync mute state with video manager
  useEffect(() => {
    if (currentMedia?.type === 'video' && currentVideoRef.current) {
      setMuted(isMuted)
    }
  }, [isMuted, currentMedia?.type, setMuted])

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX)
  }

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return

    const distance = touchStart - touchEnd
    const isLeftSwipe = distance > 50
    const isRightSwipe = distance < -50

    if (isLeftSwipe && currentIndex < mediaItems.length - 1) {
      setCurrentIndex(currentIndex + 1)
    }
    if (isRightSwipe && currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }

    setTouchStart(0)
    setTouchEnd(0)
  }

  const goToSlide = (index: number) => {
    setCurrentIndex(index)
  }

  const goToPrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  const goToNext = () => {
    if (currentIndex < mediaItems.length - 1) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const handleMuteToggle = () => {
    const newMuted = toggleMute()
    if (newMuted !== undefined) {
      setIsMuted(newMuted)
    }
  }

  // Generate Google Maps embed URL for explurged posts
  const getMapUrl = (location: typeof post.location) => {
    if (!location) return ''
    // Using a simple embed URL without API key (works for basic display)
    return `https://www.google.com/maps?q=${encodeURIComponent(location.name)}&output=embed&zoom=15`
  }

  return (
    <article className={`post ${isAd ? 'post-ad' : ''} ${isExplurged ? 'post-explurged' : ''}`} ref={containerRef}>
      <header className="post-header">
        <div className="post-user-info">
          <CachedImage src={post.avatar} alt={post.username} className="post-avatar" width={32} height={32} priority />
          <div className="post-user-details">
            <div className="post-username-row">
              <span className="post-username">{post.name || post.username}</span>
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
            {isExplurged && post.location && (
              <span className="post-explurged-label">Explurged-In {post.location.name}</span>
            )}
            {post.timestamp && <span className="post-timestamp">{post.timestamp}</span>}
            {post.music && <span className="post-music">{post.music}</span>}
          </div>
        </div>
        <div className="post-header-actions">
          <button className="post-follow-button" aria-label="Follow">
            + Follow
          </button>
          <button className="post-more-button" aria-label="More options">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="1" />
              <circle cx="12" cy="5" r="1" />
              <circle cx="12" cy="19" r="1" />
            </svg>
          </button>
        </div>
      </header>

      {/* Caption above media */}
      {post.caption && (
        <div className="post-caption-above">
          <span className="caption-text">{renderRichText(displayCaption)}</span>
          {shouldTruncate && (
            <button
              className="caption-more-button"
              onClick={() => setIsCaptionExpanded(!isCaptionExpanded)}
            >
              {isCaptionExpanded ? ' less' : ' more'}
            </button>
          )}
        </div>
      )}

      {isExplurged ? (
        // Explurged posts: Map only (no images/videos)
        <div className="post-media-container post-media-explurged">
          {post.location && (
            <div className="explurged-map-section explurged-map-full">
              <iframe
                src={getMapUrl(post.location)}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={`Map of ${post.location.name}`}
              />
            </div>
          )}
        </div>
      ) : (
        <div
          className="post-media-container"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="carousel-wrapper">
            <div
              className="carousel-track"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {mediaItems.map((media, index) => (
                <div key={index} className="carousel-slide">
                  {media.type === 'video' ? (
                    <>
                      <CachedVideo
                        ref={el => {
                          videoRefs.current[index] = el
                          if (index === currentIndex) {
                            currentVideoRef.current = el
                          }
                        }}
                        src={media.url}
                        className="post-video"
                        muted={isMuted}
                        loop
                        playsInline
                        preload={index === currentIndex ? 'metadata' : 'none'}
                      />
                      {index === currentIndex && (
                        <button
                          className="video-mute-button"
                          onClick={handleMuteToggle}
                          aria-label={isMuted ? 'Unmute' : 'Mute'}
                        >
                          {isMuted ? (
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                              <path d="M11 5L6 9H2v6h4l5 4V5z" />
                              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                              <line x1="2" y1="2" x2="22" y2="22" stroke="white" strokeWidth="2" />
                            </svg>
                          ) : (
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                              <path d="M11 5L6 9H2v6h4l5 4V5z" />
                              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
                            </svg>
                          )}
                        </button>
                      )}
                    </>
                  ) : (
                    <CachedImage 
                      src={media.url} 
                      alt={`${post.username} post ${index + 1}`} 
                      className="post-image"
                      priority={index === 0}
                    />
                  )}
                  {media.overlayText && (
                    <div className="post-overlay-text">
                      <div className="overlay-line overlay-line-1">{media.overlayText.line1}</div>
                      <div className="overlay-line overlay-line-2">{media.overlayText.line2}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {hasMultipleMedia && (
              <>
                {currentIndex > 0 && (
                  <button className="carousel-arrow carousel-arrow-left" onClick={goToPrevious} aria-label="Previous">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <path d="M15 18l-6-6 6-6" />
                    </svg>
                  </button>
                )}
                {currentIndex < mediaItems.length - 1 && (
                  <button className="carousel-arrow carousel-arrow-right" onClick={goToNext} aria-label="Next">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </button>
                )}
              </>
            )}
          </div>

          {hasMultipleMedia && (
            <div className="carousel-dots">
              {mediaItems.map((_, index) => (
                <button
                  key={index}
                  className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Location bar for explurged posts */}
      {isExplurged && post.location && (
        <div className="post-location-bar">
          <div className="location-info">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="location-icon">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="location-name">{post.location.name}</span>
          </div>
          <button className="bucket-list-button">
            + Bucket List
          </button>
        </div>
      )}

      <div className="post-engagement">
        <div className="engagement-left">
          <div className="like-buttons-group">
            <button
              className={`engagement-button like-button ${likeLevel >= 1 ? 'liked' : ''}`}
              onClick={() => onIncrementLikeLevel?.(post.id)}
              aria-label="Like"
            >
              {likeLevel >= 1 ? <FcLike size={22} /> : <FcLikePlaceholder size={22} />}
            </button>
            <button
              className={`engagement-button like-button ${likeLevel >= 2 ? 'liked' : ''}`}
              onClick={() => onIncrementLikeLevel?.(post.id)}
              aria-label="Like"
            >
              {likeLevel >= 2 ? <FcLike size={22} /> : <FcLikePlaceholder size={22} />}
            </button>
            <button
              className={`engagement-button like-button ${likeLevel >= 3 ? 'liked' : ''}`}
              onClick={() => onIncrementLikeLevel?.(post.id)}
              aria-label="Like"
            >
              {likeLevel >= 3 ? <FcLike size={22} /> : <FcLikePlaceholder size={22} />}
            </button>
          </div>
          {post.likes > 0 && <span className="engagement-count">{formatCompactNumber(post.likes)}</span>}
          <button className="engagement-button" onClick={() => onComment?.(post.id)} aria-label="Comment">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </button>
          {post.comments > 0 && <span className="engagement-count">{post.comments}</span>}
          <button className="engagement-button" onClick={() => setIsShareModalOpen(true)} aria-label="Share">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
        <button className="engagement-button" aria-label="Save">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
        </button>
      </div>

      <div className="post-content">
        {post.likedBy && (
          <div className="post-likes-info">
            Liked by <span className="liked-by-username">{post.likedBy}</span> and{' '}
            <span className="likes-count-link">others</span>
          </div>
        )}
        {!post.likedBy && post.likes > 0 && (
          <div className="post-likes-info">
            <span className="likes-count-link">{formatCompactNumber(post.likes)} likes</span>
          </div>
        )}

        {post.comments > 0 && (
          <button className="view-comments-button" onClick={() => onComment?.(post.id)}>
            View all {post.comments} comments
          </button>
        )}

        <div className="add-comment-section">
          <input type="text" placeholder="Add a comment..." className="comment-input" />
          <button className="emoji-button" aria-label="Emoji">
            😊
          </button>
        </div>
      </div>
      <ShareModal isOpen={isShareModalOpen} onClose={() => setIsShareModalOpen(false)} postId={post.id} />
    </article>
  )
})

Post.displayName = 'Post'

export default Post
