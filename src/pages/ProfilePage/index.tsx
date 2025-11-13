import { useUser } from '../../hooks'
import CachedImage from '../../components/shared/CachedImage'
import { formatCompactNumber } from '../../utils/formatNumber'
import './index.css'

const ProfilePage = () => {
  const { user } = useUser()

  if (!user) {
    return (
      <div className="profile-page">
        <div className="profile-empty">User not found</div>
      </div>
    )
  }

  // All profile data comes from Redux user slice
  const profileData = {
    username: user.username,
    name: user.name,
    avatar: user.avatar,
    gender: user.gender || 'Male',
    location: user.location || 'Kota, India',
    following: user.following || 0,
    followers: user.followers || 0,
    travelogue: user.travelogue || {
      miles: 0,
      countries: 1,
      cities: 1,
    },
    level: user.level || {
      name: 'Cobalt',
      counts: 8400,
      rewards: { current: 74, total: 110 },
      raffle: true,
    },
    activity: user.activity || {
      kudos: 73,
      videoViews: 244,
      explurges: 3,
      bucketList: 2,
      saved: 0,
    },
  }

  const discoverItems = [
    {
      id: 'explore-city',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ),
      title: 'Explore Your City',
      description: 'Connect with local travellers',
      color: '#0095f6',
    },
    {
      id: 'popular-places',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
      title: 'Popular Places',
      description: 'Most visited places around me',
      color: '#ff6b35',
    },
    {
      id: 'essentials',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
      ),
      title: 'Explurger Essentials',
      description: 'Shop the ultimate Travel Gear',
      color: '#ffc107',
    },
    {
      id: 'connect-contacts',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="8.5" cy="7" r="4" />
          <path d="M20 8v6M23 11h-6" />
        </svg>
      ),
      title: 'Connect with Contacts',
      description: 'See who you already know',
      color: '#0095f6',
    },
    {
      id: 'invite',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="18" cy="5" r="3" />
          <circle cx="6" cy="12" r="3" />
          <circle cx="18" cy="19" r="3" />
          <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
          <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
        </svg>
      ),
      title: 'Invite on Explurger',
      description: '',
      color: '#0095f6',
    },
    {
      id: 'get-to-know',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4M12 8h.01" />
        </svg>
      ),
      title: 'Get to know Explurger',
      description: '',
      color: '#9c27b0',
    },
    {
      id: 'settings',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="3" />
          <path d="M12 1v6m0 6v6M5.64 5.64l4.24 4.24m4.24 4.24l4.24 4.24M1 12h6m6 0h6M5.64 18.36l4.24-4.24m4.24-4.24l4.24-4.24" />
        </svg>
      ),
      title: 'Settings',
      description: '',
      color: '#ffc107',
    },
  ]

  return (
    <div className="profile-page">
      {/* Cover Photo Area */}
      <div className="profile-cover">
        {/* Empty cover - can be extended later */}
      </div>

      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-avatar-wrapper">
          <CachedImage
            src={profileData.avatar}
            alt={profileData.name}
            className="profile-avatar"
            width={120}
            height={120}
            priority
          />
        </div>

        <div className="profile-info">
          <div className="profile-name-row">
            <h1 className="profile-name">{profileData.name}</h1>
            <span className="profile-emoji">😉</span>
          </div>
          <p className="profile-username">@{profileData.username}.k71vf3f7</p>
          <div className="profile-details">
            <span className="profile-gender">{profileData.gender}</span>
            <span className="profile-location">{profileData.location}</span>
          </div>

          <div className="profile-actions">
            <button className="btn-view-profile">View Profile</button>
            <button className="btn-share-profile">Share Profile</button>
          </div>
        </div>
      </div>

      {/* Followers/Following Stats */}
      <div className="profile-stats">
        <div className="stat-item">
          <span className="stat-value">{profileData.following}</span>
          <span className="stat-label">FOLLOWING</span>
        </div>
        <div className="stat-item">
          <span className="stat-value">{profileData.followers}</span>
          <span className="stat-label">FOLLOWERS</span>
        </div>
      </div>

      {/* Activity Cards */}
      <div className="activity-cards">
        <div className="activity-card travelogue-card">
          <div className="card-icon" style={{ color: '#0095f6' }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
          </div>
          <div className="card-content">
            <h3 className="card-title">Automatic Travelogue</h3>
            <div className="card-metrics">
              <div className="metric-item">
                <span className="metric-value">{profileData.travelogue.miles}</span>
                <span className="metric-label">Miles</span>
              </div>
              <div className="metric-item">
                <span className="metric-value">{profileData.travelogue.countries}</span>
                <span className="metric-label">Country</span>
              </div>
              <div className="metric-item">
                <span className="metric-value">{profileData.travelogue.cities}</span>
                <span className="metric-label">City</span>
              </div>
            </div>
          </div>
        </div>

        <div className="activity-card level-card">
          <div className="card-icon" style={{ color: '#fff' }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          </div>
          <div className="card-content">
            <h3 className="card-title">Level & Reward</h3>
            <div className="card-level-name">{profileData.level.name}</div>
            <div className="card-metrics">
              <div className="metric-item">
                <span className="metric-value">{formatCompactNumber(profileData.level.counts)}</span>
                <span className="metric-label">Counts</span>
              </div>
              <div className="metric-item">
                <span className="metric-value">{profileData.level.rewards.current} of {profileData.level.rewards.total}</span>
                <span className="metric-label">Rewards</span>
              </div>
              <div className="metric-item">
                <span className="metric-value">Raffle</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Analytics Section */}
      <div className="profile-section">
        <div className="section-header">
          <div className="section-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="20" x2="18" y2="10" />
              <line x1="12" y1="20" x2="12" y2="4" />
              <line x1="6" y1="20" x2="6" y2="14" />
            </svg>
          </div>
          <h2 className="section-title">Analytics</h2>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="section-arrow">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </div>
        <p className="section-description">Track your performance</p>
      </div>

      {/* My Activity Section */}
      <div className="profile-section">
        <h2 className="section-title">My Activity</h2>
        <div className="activity-list">
          <div className="activity-item">
            <div className="activity-icon" style={{ color: '#0095f6' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </div>
            <div className="activity-content">
              <div className="activity-label">Kudos</div>
            </div>
            <div className="activity-value">{profileData.activity.kudos}</div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="activity-arrow">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </div>

          <div className="activity-item">
            <div className="activity-icon" style={{ color: '#0095f6' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            </div>
            <div className="activity-content">
              <div className="activity-label">Video Views</div>
            </div>
            <div className="activity-value">{formatCompactNumber(profileData.activity.videoViews)}</div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="activity-arrow">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </div>

          <div className="activity-item">
            <div className="activity-icon" style={{ color: '#0095f6' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <line x1="9" y1="3" x2="9" y2="21" />
              </svg>
            </div>
            <div className="activity-content">
              <div className="activity-label">Explurges/ Posts</div>
            </div>
            <div className="activity-value">{profileData.activity.explurges}</div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="activity-arrow">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </div>

          <div className="activity-item">
            <div className="activity-icon" style={{ color: '#87ceeb' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 3h18v18H3z" />
                <path d="M12 8v8M8 12h8" />
              </svg>
            </div>
            <div className="activity-content">
              <div className="activity-label">Bucket List</div>
              <div className="activity-subtext">Build your travel wishlist</div>
            </div>
            <div className="activity-value">{profileData.activity.bucketList}</div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="activity-arrow">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </div>

          <div className="activity-item">
            <div className="activity-icon" style={{ color: '#0095f6' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </div>
            <div className="activity-content">
              <div className="activity-label">Saved</div>
              <div className="activity-subtext">Check your saved Posts</div>
            </div>
            <div className="activity-value">{profileData.activity.saved}</div>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="activity-arrow">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </div>
        </div>
      </div>

      {/* Discover Section */}
      <div className="profile-section">
        <h2 className="section-title">Discover</h2>
        <div className="discover-list">
          {discoverItems.map(item => (
            <div key={item.id} className="discover-item">
              <div className="discover-icon" style={{ color: item.color }}>
                {item.icon}
              </div>
              <div className="discover-content">
                <div className="discover-label">{item.title}</div>
                {item.description && (
                  <div className="discover-subtext">{item.description}</div>
                )}
              </div>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="discover-arrow">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </div>
          ))}
        </div>
      </div>
    </div>
  )



}
export default ProfilePage

