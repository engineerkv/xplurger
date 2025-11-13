import { useEffect } from 'react'
import { List, useListRef } from 'react-window'
import type { RowComponentProps } from 'react-window'
import type { Post } from '../../../store/slices/postsSlice'
import PostItem from '../../features/posts/Post'
import { useContainerHeight } from '../../../hooks/useContainerHeight'
import './index.css'

interface VirtualizedPostListProps {
  posts: Post[]
  onIncrementLikeLevel?: (postId: string) => void
  onComment?: (postId: string) => void
  initialScrollOffset?: number
  loading?: boolean
}

// Estimated post height (including margin) - adjust based on your design
// Includes: header (~60px) + media (~614px for square) + engagement (~60px) + content (~100px) + margin-bottom (32px)
const ESTIMATED_POST_HEIGHT = 866 // Average post height in pixels (834px content + 32px margin)

// Props that will be passed via rowProps (excluding index and style which are provided automatically)
type PostRowProps = {
  posts: Post[]
  onIncrementLikeLevel?: (postId: string) => void
  onComment?: (postId: string) => void
}

const PostRow = ({ index, style, posts, onIncrementLikeLevel, onComment }: RowComponentProps<PostRowProps>) => {
  const post = posts[index]
  
  // Return empty div if no post (shouldn't happen, but TypeScript requires non-null return)
  if (!post) {
    return <div style={style} />
  }

  return (
    <div 
      style={{
        ...style,
        width: '100%',
        padding: 0,
        margin: 0,
        boxSizing: 'border-box',
      }}
    >
      <PostItem
        post={post}
        onIncrementLikeLevel={onIncrementLikeLevel}
        onComment={onComment}
      />
    </div>
  )
}

const VirtualizedPostList = ({
  posts,
  onIncrementLikeLevel,
  onComment,
  initialScrollOffset = 0,
  loading = false,
}: VirtualizedPostListProps) => {
  const listRef = useListRef(null)
  const { containerRef } = useContainerHeight(800)

  // Restore scroll position
  useEffect(() => {
    if (initialScrollOffset > 0) {
      // Use requestAnimationFrame to ensure DOM is ready
      const restoreScroll = () => {
        // First, scroll the window to the saved position
        window.scrollTo({ top: initialScrollOffset, behavior: 'auto' })
        
        // Also update the virtualized list if available
        if (listRef.current) {
          const rowIndex = Math.floor(initialScrollOffset / ESTIMATED_POST_HEIGHT)
          listRef.current.scrollToRow({ index: rowIndex, behavior: 'auto' })
        }
      }
      
      // Use multiple attempts to ensure scroll restoration works
      requestAnimationFrame(() => {
        restoreScroll()
        // Second attempt after a short delay to handle async rendering
        setTimeout(restoreScroll, 50)
      })
    }
  }, [initialScrollOffset, listRef])

  // Show loading state or empty state
  if (loading || posts.length === 0) {
    if (loading) {
      return (
        <div className="virtualized-post-list-loading">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="post-skeleton">
              <div className="skeleton-header">
                <div className="skeleton-avatar" />
                <div className="skeleton-header-text">
                  <div className="skeleton-line skeleton-line-short" />
                  <div className="skeleton-line skeleton-line-very-short" />
                </div>
              </div>
              <div className="skeleton-image" />
              <div className="skeleton-footer">
                <div className="skeleton-line skeleton-line-medium" />
                <div className="skeleton-line skeleton-line-long" />
              </div>
            </div>
          ))}
        </div>
      )
    }
    return (
      <div className="virtualized-post-list-empty">
        <p>No posts available</p>
      </div>
    )
  }

  // Calculate total height for all posts to enable parent scroll
  // Use a very large height so parent container handles scrolling
  const totalContentHeight = posts.length * ESTIMATED_POST_HEIGHT

  return (
    <div ref={containerRef} className="virtualized-post-list-container">
      <List
        listRef={listRef}
        rowCount={posts.length}
        rowHeight={ESTIMATED_POST_HEIGHT}
        overscanCount={3}
        className="virtualized-post-list"
        style={{ 
          height: totalContentHeight, 
          width: '100%',
          overflow: 'hidden',
        }}
        rowComponent={PostRow}
        rowProps={{
          posts,
          onIncrementLikeLevel,
          onComment,
        }}
      />
    </div>
  )
}

export default VirtualizedPostList

