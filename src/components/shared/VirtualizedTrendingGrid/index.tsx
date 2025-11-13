import { useEffect, useMemo, useRef, useState } from 'react'
import { Grid, useGridRef } from 'react-window'
import type { CellComponentProps } from 'react-window'
import type { Post } from '../../../store/slices/postsSlice'
import CachedImage from '../CachedImage'
import CachedVideo from '../CachedVideo'
import { formatCompactNumber } from '../../../utils/formatNumber'
import { PlayIcon, HeartIcon, CommentIcon, VerifiedBadgeIcon } from '../../../assets/svg'
import { useVideoPlayback } from '../../../hooks'
import { useContainerHeight } from '../../../hooks/useContainerHeight'
import './index.css'

interface VirtualizedTrendingGridProps {
  posts: Post[]
  onClick: (postId: string) => void
  initialScrollOffset?: { scrollTop: number; scrollLeft: number }
}

/**
 * Calculate grid dimensions based on viewport
 * Accounts for sidebar, padding, and ensures no horizontal scroll
 */
const useGridDimensions = () => {
  const [dimensions, setDimensions] = useState(() => {
    const viewportWidth = window.innerWidth
    const isDesktop = viewportWidth >= 1024
    const sidebarWidth = isDesktop ? 244 : 0
    
    // Get actual container element to measure real available width
    const container = document.querySelector('.trending-page') as HTMLElement
    let availableWidth = viewportWidth - sidebarWidth
    
    if (container) {
      const containerRect = container.getBoundingClientRect()
      // Use clientWidth instead of width to exclude borders
      // Subtract padding to get actual content width
      const computedStyle = window.getComputedStyle(container)
      const paddingLeft = parseFloat(computedStyle.paddingLeft) || 0
      const paddingRight = parseFloat(computedStyle.paddingRight) || 0
      availableWidth = containerRect.width - paddingLeft - paddingRight
    } else {
      // Fallback calculation
      let pagePadding = 40
      if (viewportWidth < 768) {
        pagePadding = 16
      } else if (viewportWidth < 480) {
        pagePadding = 12
      }
      const totalPadding = pagePadding * 2
      const maxContentWidth = 935
      availableWidth = Math.min(
        viewportWidth - sidebarWidth - totalPadding,
        maxContentWidth - totalPadding
      )
    }
    
    let columnCount = 3
    if (viewportWidth < 768) {
      columnCount = 2
    } else if (viewportWidth < 480) {
      columnCount = 2
    } else if (viewportWidth < 360) {
      columnCount = 1
    }
    
    // Use smaller gaps to maximize space for videos
    const gap = viewportWidth >= 1024 ? 3 : viewportWidth > 768 ? 2 : 2
    const totalGapWidth = gap * (columnCount - 1)
    // Calculate column width with a larger buffer to ensure no overflow
    // Subtract 8px total to account for rounding, borders, and any unexpected spacing
    const columnWidth = Math.floor((availableWidth - totalGapWidth - 8) / columnCount)
    
    // Video aspect ratio is 9:16 (portrait), so height = width * (16/9)
    const videoHeight = Math.floor(columnWidth * (16 / 9))
    const detailsHeight = 48 // Further reduced to save space
    const rowHeight = videoHeight + detailsHeight
    
    return { columnCount, columnWidth, rowHeight, gap }
  })

  useEffect(() => {
    const updateDimensions = () => {
      const viewportWidth = window.innerWidth
      const isDesktop = viewportWidth >= 1024
      const sidebarWidth = isDesktop ? 244 : 0
      
      // Get actual container element to measure real available width
      const container = document.querySelector('.trending-page') as HTMLElement
      let availableWidth = viewportWidth - sidebarWidth
      
      if (container) {
        const containerRect = container.getBoundingClientRect()
        // Use clientWidth instead of width to exclude borders
        // Subtract padding to get actual content width
        const computedStyle = window.getComputedStyle(container)
        const paddingLeft = parseFloat(computedStyle.paddingLeft) || 0
        const paddingRight = parseFloat(computedStyle.paddingRight) || 0
        availableWidth = containerRect.width - paddingLeft - paddingRight
      } else {
        // Fallback calculation
        let pagePadding = 40
        if (viewportWidth < 768) {
          pagePadding = 16
        } else if (viewportWidth < 480) {
          pagePadding = 12
        }
        const totalPadding = pagePadding * 2
        const maxContentWidth = 935
        availableWidth = Math.min(
          viewportWidth - sidebarWidth - totalPadding,
          maxContentWidth - totalPadding
        )
      }
      
      let columnCount = 3
      if (viewportWidth < 768) {
        columnCount = 2
      } else if (viewportWidth < 480) {
        columnCount = 2
      } else if (viewportWidth < 360) {
        columnCount = 1
      }
      
      const gap = viewportWidth >= 1024 ? 3 : viewportWidth > 768 ? 2 : 2
      const totalGapWidth = gap * (columnCount - 1)
      // Calculate column width with a larger buffer to ensure no overflow
      // Subtract 8px total to account for rounding, borders, and any unexpected spacing
      const columnWidth = Math.floor((availableWidth - totalGapWidth - 8) / columnCount)
      const videoHeight = Math.floor(columnWidth * (16 / 9))
      const detailsHeight = 48
      const rowHeight = videoHeight + detailsHeight
      
      setDimensions({ columnCount, columnWidth, rowHeight, gap })
    }

    // Initial update after a short delay to ensure DOM is ready
    const timeoutId = setTimeout(updateDimensions, 100)
    
    window.addEventListener('resize', updateDimensions)
    return () => {
      window.removeEventListener('resize', updateDimensions)
      clearTimeout(timeoutId)
    }
  }, [])

  return dimensions
}

// Props that will be passed via cellProps (excluding columnIndex, rowIndex, and style which are provided automatically)
type GridCellProps = {
  posts: Post[]
  columnCount: number
  onClick: (postId: string) => void
  columnWidth: number
  rowHeight: number
  gap: number
}

const GridCell = ({
  columnIndex,
  rowIndex,
  style,
  posts,
  columnCount,
  onClick,
  columnWidth,
  rowHeight,
  gap,
}: CellComponentProps<GridCellProps>) => {
  const index = rowIndex * columnCount + columnIndex
  const post = posts[index]
  
  // Return empty div if no post (shouldn't happen, but TypeScript requires non-null return)
  if (!post) {
    return (
      <div 
        style={{
          ...style,
          width: `${columnWidth}px`,
          maxWidth: `${columnWidth}px`,
          height: `${rowHeight}px`,
          paddingRight: `${gap}px`,
          paddingBottom: `${gap}px`,
          boxSizing: 'border-box',
          margin: 0,
        }} 
      />
    )
  }

  const videoRef = useRef<HTMLVideoElement>(null)
  const videoUrl = post.media?.[0]?.url || post.image || ''
  
  useVideoPlayback(videoRef, true, true)

  return (
    <div 
      style={{
        ...style,
        width: `${columnWidth}px`,
        maxWidth: `${columnWidth}px`,
        height: `${rowHeight}px`,
        paddingRight: `${gap}px`,
        paddingBottom: `${gap}px`,
        boxSizing: 'border-box',
        margin: 0,
      }} 
      className="virtualized-grid-cell"
    >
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
            <PlayIcon width={48} height={48} />
          </div>
          <div className="video-info-overlay">
            <div className="video-views">{formatCompactNumber(post.likes)} views</div>
          </div>
          <div className="video-hover-overlay">
            <div className="video-hover-stats">
              <div className="hover-stat-item">
                <HeartIcon width={16} height={16} />
                <span>{formatCompactNumber(post.likes)}</span>
              </div>
              <div className="hover-stat-item">
                <CommentIcon width={16} height={16} />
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
                    <VerifiedBadgeIcon width={12} height={12} />
                  </span>
                )}
              </div>
              {post.caption && <div className="video-caption">{post.caption}</div>}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const VirtualizedTrendingGrid = ({
  posts,
  onClick,
  initialScrollOffset,
}: VirtualizedTrendingGridProps) => {
  const gridRef = useGridRef(null)
  const { containerRef, height } = useContainerHeight(600)
  const dimensions = useGridDimensions()
  const rowCount = useMemo(() => Math.ceil(posts.length / dimensions.columnCount), [posts.length, dimensions.columnCount])

  // Restore scroll position
  useEffect(() => {
    if (gridRef.current && initialScrollOffset) {
      // Calculate which row to scroll to
      const rowIndex = Math.floor(initialScrollOffset.scrollTop / dimensions.rowHeight)
      gridRef.current.scrollToCell({
        rowIndex,
        columnIndex: 0,
        behavior: 'auto',
      })
    }
  }, [initialScrollOffset, gridRef, dimensions.rowHeight])

  if (posts.length === 0) {
    return (
      <div className="virtualized-grid-empty">
        <p>No trending videos available</p>
      </div>
    )
  }

  return (
    <div ref={containerRef} className="virtualized-grid-container" style={{ height: '100%', width: '100%' }}>
      <Grid
        gridRef={gridRef}
        columnCount={dimensions.columnCount}
        columnWidth={dimensions.columnWidth + dimensions.gap}
        rowCount={rowCount}
        rowHeight={dimensions.rowHeight + dimensions.gap}
        overscanCount={3}
        className="virtualized-trending-grid"
        style={{ 
          height: height, 
          width: '100%',
          maxWidth: '100%',
          overflow: 'auto',
          boxSizing: 'border-box',
        }}
        cellComponent={GridCell}
        cellProps={{
          posts,
          columnCount: dimensions.columnCount,
          onClick,
          columnWidth: dimensions.columnWidth,
          rowHeight: dimensions.rowHeight,
          gap: dimensions.gap,
        }}
      />
    </div>
  )
}

export default VirtualizedTrendingGrid
