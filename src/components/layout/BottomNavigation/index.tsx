import { useNavigate, useLocation } from 'react-router-dom'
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
  icon: React.ReactElement
  path: string
  badge?: number
}

const BottomNavigation = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const navItems: NavItem[] = [
    {
      id: 'home',
      icon: <HomeIcon width={24} height={24} />,
      path: '/',
    },
    {
      id: 'trending',
      icon: <TrendingIcon width={24} height={24} />,
      path: '/trending',
    },
    {
      id: 'create',
      icon: <CreateIcon width={24} height={24} />,
      path: '/create',
    },
    {
      id: 'profile',
      icon: <ProfileIcon width={24} height={24} />,
      path: '/profile',
    },
    {
      id: 'messages',
      icon: <MessagesIcon width={24} height={24} />,
      path: '/messages',
      badge: 7,
    },
    {
      id: 'notifications',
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
    <nav className="bottom-navigation">
      {navItems.map(item => (
        <button
          key={item.id}
          className={`bottom-nav-item ${isActive(item.path) ? 'active' : ''}`}
          onClick={() => handleNavigate(item.path)}
          aria-label={item.id}
        >
          <span className="bottom-nav-icon">{item.icon}</span>
          {item.badge && <span className="bottom-nav-badge">{item.badge}</span>}
        </button>
      ))}
    </nav>
  )
}

export default BottomNavigation
