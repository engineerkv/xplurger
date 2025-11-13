import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../store/hooks'
import {
  setNotifications,
  setFollowRequests,
  setLoading,
  setError,
  markAsRead,
  markAllAsRead,
} from '../store/slices/notificationsSlice'
import { notificationsService } from '../services'

/**
 * Custom hook for notifications feature
 */
export const useNotifications = () => {
  const dispatch = useAppDispatch()
  const { notifications, followRequests, loading, error, isInitialized } = useAppSelector(state => state.notifications)

  useEffect(() => {
    // Only load if data hasn't been initialized yet
    if (!isInitialized && !loading) {
      const loadNotifications = async () => {
        dispatch(setLoading(true))
        try {
          const [fetchedNotifications, fetchedFollowRequests] = await Promise.all([
            notificationsService.fetchNotifications(),
            notificationsService.fetchFollowRequests(),
          ])
          dispatch(setNotifications(fetchedNotifications))
          dispatch(setFollowRequests(fetchedFollowRequests))
        } catch (err) {
          dispatch(setError(err instanceof Error ? err.message : 'Failed to load notifications'))
        }
      }

      loadNotifications()
    }
  }, [dispatch, isInitialized, loading])

  const handleMarkAsRead = (id: string) => {
    dispatch(markAsRead(id))
  }

  const handleMarkAllAsRead = () => {
    dispatch(markAllAsRead())
  }

  // Group notifications by time period
  const groupedNotifications = {
    thisWeek: notifications.filter(n => n.timestamp.includes('d')),
    earlier: notifications.filter(n => !n.timestamp.includes('d')),
  }

  const unreadCount = notifications.filter(n => !n.read).length + followRequests.filter(n => !n.read).length

  return {
    notifications,
    followRequests,
    groupedNotifications,
    unreadCount,
    loading,
    error,
    markAsRead: handleMarkAsRead,
    markAllAsRead: handleMarkAllAsRead,
  }
}

