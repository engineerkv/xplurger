import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { PageHeader } from '../../components/layout'
import CachedImage from '../../components/shared/CachedImage'
import { SearchIcon, WalkIcon } from '../../assets/svg'
import { TAG_PEOPLE_USERS, type TagPeopleUser } from '../../constants/data'
import './index.css'

const TagPeoplePage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [searchQuery, setSearchQuery] = useState('')

  // Get return path from location state, default to create page
  const returnPath = (location.state as { returnPath?: string })?.returnPath || '/create'

  // Use users from constants
  const users = TAG_PEOPLE_USERS

  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.location.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleUserSelect = (selectedUser: TagPeopleUser) => {
    // Store selected user and return to create page
    const navState = location.state as { 
      returnPath?: string
      preservedStep?: string
      selectedLocation?: any
      selectedDestination?: any
      selectedBucketListItem?: any
      selectedUsers?: any[]
    } | undefined
    // Merge with existing selected users if any
    const existingUsers = navState?.selectedUsers || []
    const updatedUsers = [...existingUsers, selectedUser]
    navigate(returnPath, {
      state: {
        selectedUsers: updatedUsers,
        preservedStep: navState?.preservedStep,
        // Preserve all other selections
        selectedLocation: navState?.selectedLocation,
        selectedDestination: navState?.selectedDestination,
        selectedBucketListItem: navState?.selectedBucketListItem,
      },
    })
  }

  const formatDistance = (miles: number) => {
    if (miles >= 1000) {
      return `${(miles / 1000).toFixed(1)}K Miles`
    }
    return `${miles.toFixed(1)} Miles`
  }

  return (
    <div className="tag-people-page">
      <PageHeader title="Tag People" showBack onBack={() => navigate(returnPath)} />
      
      <div className="tag-people-content">
        <div className="search-section">
          <div className="search-bar">
            <SearchIcon width={20} height={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search"
              className="search-input"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="users-list">
          {filteredUsers.map(user => (
            <div
              key={user.id}
              className="user-item"
              onClick={() => handleUserSelect(user)}
            >
              <CachedImage src={user.avatar} alt={user.name} className="user-avatar" width={56} height={56} />
              <div className="user-details">
                <div className="user-name-row">
                  <div className="user-name">{user.name}</div>
                  {user.username && (
                    <div className="user-username">@{user.username}</div>
                  )}
                </div>
                <div className="user-location-row">
                  <span className="user-distance">({formatDistance(user.distance)})</span>
                  <WalkIcon width={14} height={14} className="walk-icon" />
                  <span className="user-location">{user.location}</span>
                </div>
                {user.isFollowed && (
                  <div className="user-follow-status">Followed by me</div>
                )}
              </div>
              <button className="view-button" onClick={(e) => {
                e.stopPropagation()
                handleUserSelect(user)
              }}>
                View
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )



}
export default TagPeoplePage

