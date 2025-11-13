import { useNavigate, useLocation } from 'react-router-dom'
import { useAppDispatch } from '../../../store/hooks'
import { logout } from '../../../store/slices/userSlice'
import { useUser } from '../../../hooks'
import {
  HomeIcon,
  TrendingIcon,
  CreateIcon,
  ProfileIcon,
  MessagesIcon,
  NotificationsIcon,
} from '../../../assets/svg'
import './index.css'

interface NavItem {
  id: string
  label: string
  icon: React.ReactElement
  path: string
  badge?: number
}

const LeftSidebar = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useAppDispatch()
  const { user } = useUser()

  const handleLogout = () => {
    dispatch(logout())
    // Clear persisted storage
    localStorage.clear()
    sessionStorage.clear()
    // Navigate to home or login page
    navigate('/')
    // Reload the page to clear all state
    window.location.reload()
  }

  const navItems: NavItem[] = [
    {
      id: 'home',
      label: 'Home',
      icon: <HomeIcon width={24} height={24} />,
      path: '/',
    },
    {
      id: 'trending',
      label: 'Trending',
      icon: <TrendingIcon width={24} height={24} />,
      path: '/trending',
    },
    {
      id: 'create',
      label: 'Create',
      icon: <CreateIcon width={24} height={24} />,
      path: '/create',
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: <ProfileIcon width={24} height={24} />,
      path: '/profile',
    },
    {
      id: 'messages',
      label: 'Messages',
      icon: <MessagesIcon width={24} height={24} />,
      path: '/messages',
      badge: 7,
    },
    {
      id: 'notifications',
      label: 'Notifications',
      icon: <NotificationsIcon width={24} height={24} />,
      path: '/notifications',
    },
  ]

  const isActive = (path: string) => {
    if (path === '/') {
      return location.pathname === '/'
    }
    return location.pathname.startsWith(path)
  }

  const handleNavigate = (path: string) => {
    navigate(path)
    // Scroll to top when navigating
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <aside className="left-sidebar">
      <div className="sidebar-logo">
        <img src="/explurger-logo.png" alt="Explurger" className="logo-image" />
      </div>
      <nav className="sidebar-nav">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
            onClick={() => handleNavigate(item.path)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
            {item.badge && <span className="nav-badge">{item.badge}</span>}
          </button>
        ))}
      </nav>
      {user && (
        <div className="sidebar-user-section">
          <img src={user.avatar} alt={user.username} className="sidebar-user-avatar" />
          <div className="sidebar-user-info">
            <div className="sidebar-user-username">{user.username}</div>
            <div className="sidebar-user-name">{user.name}</div>
          </div>
          <button className="sidebar-logout-button" onClick={handleLogout} disabled aria-disabled="true">
            Logout
          </button>
        </div>
      )}
    </aside>
  )
}

export default LeftSidebar

