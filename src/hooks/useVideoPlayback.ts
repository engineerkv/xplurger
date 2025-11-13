import { useEffect, useRef } from 'react'
import type { RefObject } from 'react'

/**
 * Global video manager to ensure only one video plays sound at a time
 */
class VideoManager {
  private activeVideo: HTMLVideoElement | null = null
  private videos: Set<HTMLVideoElement> = new Set()

  register(video: HTMLVideoElement) {
    this.videos.add(video)
  }

  unregister(video: HTMLVideoElement) {
    this.videos.delete(video)
    if (this.activeVideo === video) {
      this.activeVideo = null
    }
  }

  setActiveVideo(video: HTMLVideoElement | null) {
    // Mute all other videos
    this.videos.forEach(v => {
      if (v !== video) {
        v.muted = true
      }
    })

    // Set the active video
    if (video) {
      video.muted = false
    }

    this.activeVideo = video
  }

  muteAll() {
    this.videos.forEach(v => {
      v.muted = true
    })
    this.activeVideo = null
  }
}

const videoManager = new VideoManager()

/**
 * Hook to manage video playback based on viewport visibility
 * Only one video can have sound at a time
 */
export const useVideoPlayback = (
  videoRef: RefObject<HTMLVideoElement | null>,
  isVideo: boolean,
  shouldPlay: boolean = true
) => {
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    if (!isVideo || !videoRef.current) return

    const video = videoRef.current

    // Register video with manager
    videoManager.register(video)

    // Set up Intersection Observer
    observerRef.current = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting && shouldPlay) {
            // Video is in viewport - play it
            video.play().catch(() => {
              // Autoplay failed, user interaction required
            })
          } else {
            // Video is out of viewport - pause it
            video.pause()
          }
        })
      },
      {
        threshold: 0.5, // Video must be at least 50% visible
        rootMargin: '0px',
      }
    )

    observerRef.current.observe(video)

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect()
      }
      videoManager.unregister(video)
    }
  }, [videoRef, isVideo, shouldPlay])

  const toggleMute = (): boolean => {
    if (!videoRef.current) return true

    const video = videoRef.current
    const wasMuted = video.muted

    if (wasMuted) {
      // Unmute this video (will mute all others)
      videoManager.setActiveVideo(video)
    } else {
      // Mute this video
      video.muted = true
      videoManager.setActiveVideo(null)
    }

    return !wasMuted
  }

  const setMuted = (muted: boolean) => {
    if (!videoRef.current) return

    const video = videoRef.current
    if (muted) {
      video.muted = true
      if (videoManager['activeVideo'] === video) {
        videoManager.setActiveVideo(null)
      }
    } else {
      videoManager.setActiveVideo(video)
    }
  }

  return { toggleMute, setMuted }
}

