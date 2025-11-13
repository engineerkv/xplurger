import { } from 'react'
import { PageHeader } from '../../components/layout'
import { useNotifications } from '../../hooks'
import CachedImage from '../../components/shared/CachedImage'
import './index.css'

const NotificationsPage = () => {
  const { followRequests, groupedNotifications, markAsRead, markAllAsRead } = useNotifications()

  const formatNotificationText = (notification: typeof followRequests[0]) => {
    if (notification.type === 'follow_request') {
      return (
        <>
          <span className="notification-username">{notification.users[0].username}</span> {notification.text}
        </>
      )
    }
    return notification.text
  }

  return (
    <div className="notifications-page">
      <PageHeader
        title="Notifications"
        action={
          <button className="mark-all-read-button" onClick={markAllAsRead}>
            Mark all as read
          </button>
        }
      />

      <div className="notifications-content">
        {followRequests.length > 0 && (
          <div className="notifications-section">
            <h3 className="notifications-section-title">Follow Requests</h3>
            <div className="notifications-list">
              {followRequests.map(request => (
                <div
                  key={request.id}
                  className={`notification-item ${!request.read ? 'unread' : ''}`}
                  onClick={() => markAsRead(request.id)}
                >
                  <div className="notification-avatar-wrapper">
                    <CachedImage
                      src={request.users[0].avatar}
                      alt={request.users[0].username}
                      className="notification-avatar"
                      width={44}
                      height={44}
                    />
                  </div>
                  <div className="notification-content">
                    <div className="notification-text">
                      {formatNotificationText(request)}
                    </div>
                    <div className="notification-time">{request.timestamp}</div>
                  </div>
                  <div className="notification-actions">
                    <button className="notification-action-button accept">Accept</button>
                    <button className="notification-action-button decline">Decline</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {groupedNotifications.thisWeek.length > 0 && (
          <div className="notifications-section">
            <h3 className="notifications-section-title">This Week</h3>
            <div className="notifications-list">
              {groupedNotifications.thisWeek.map(notification => (
                <div
                  key={notification.id}
                  className={`notification-item ${!notification.read ? 'unread' : ''}`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="notification-avatar-wrapper">
                    {notification.users.length > 1 ? (
                      <div className="notification-avatars-multiple">
                        <CachedImage
                          src={notification.users[0].avatar}
                          alt={notification.users[0].username}
                          className="notification-avatar-small"
                          width={32}
                          height={32}
                        />
                        <CachedImage
                          src={notification.users[1].avatar}
                          alt={notification.users[1].username}
                          className="notification-avatar-small"
                          width={32}
                          height={32}
                        />
                      </div>
                    ) : (
                      <CachedImage
                        src={notification.users[0].avatar}
                        alt={notification.users[0].username}
                        className="notification-avatar"
                        width={44}
                        height={44}
                      />
                    )}
                  </div>
                  <div className="notification-content">
                    <div className="notification-text">{notification.text}</div>
                    <div className="notification-time">{notification.timestamp}</div>
                  </div>
                  {notification.thumbnail && (
                    <div className="notification-thumbnail">
                      <CachedImage src={notification.thumbnail} alt="Post thumbnail" width={44} height={44} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {groupedNotifications.earlier.length > 0 && (
          <div className="notifications-section">
            <h3 className="notifications-section-title">Earlier</h3>
            <div className="notifications-list">
              {groupedNotifications.earlier.map(notification => (
                <div
                  key={notification.id}
                  className={`notification-item ${!notification.read ? 'unread' : ''}`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="notification-avatar-wrapper">
                    {notification.users.length > 1 ? (
                      <div className="notification-avatars-multiple">
                        <CachedImage
                          src={notification.users[0].avatar}
                          alt={notification.users[0].username}
                          className="notification-avatar-small"
                          width={32}
                          height={32}
                        />
                        <CachedImage
                          src={notification.users[1].avatar}
                          alt={notification.users[1].username}
                          className="notification-avatar-small"
                          width={32}
                          height={32}
                        />
                      </div>
                    ) : (
                      <CachedImage
                        src={notification.users[0].avatar}
                        alt={notification.users[0].username}
                        className="notification-avatar"
                        width={44}
                        height={44}
                      />
                    )}
                  </div>
                  <div className="notification-content">
                    <div className="notification-text">{notification.text}</div>
                    <div className="notification-time">{notification.timestamp}</div>
                  </div>
                  {notification.thumbnail && (
                    <div className="notification-thumbnail">
                      <CachedImage src={notification.thumbnail} alt="Post thumbnail" width={44} height={44} />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {followRequests.length === 0 &&
          groupedNotifications.thisWeek.length === 0 &&
          groupedNotifications.earlier.length === 0 && (
            <div className="notifications-empty">
              <p>No notifications yet</p>
            </div>
          )}
      </div>
    </div>
  )



}
export default NotificationsPage
