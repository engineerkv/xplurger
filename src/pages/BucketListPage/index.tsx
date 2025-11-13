import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { PageHeader } from '../../components/layout'
import CachedImage from '../../components/shared/CachedImage'
import { formatCompactNumber } from '../../utils/formatNumber'
import { SearchIcon, FilterIcon, LocationIcon, CafeIcon, TouristSpotIcon } from '../../assets/svg'
import { BUCKET_LIST_ITEMS, type BucketListItem } from '../../constants/data'
import './index.css'

const BucketListPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState<'awaiting' | 'completed'>('awaiting')
  const [activeFilter, setActiveFilter] = useState<'all' | 'cafe' | 'tourist'>('all')
  const [showAllFilter, setShowAllFilter] = useState(true)

  // Get return path from location state, default to create page
  const returnPath = (location.state as { returnPath?: string })?.returnPath || '/create'

  // Check if location was passed from post item
  const navState = location.state as { addLocation?: { name: string; address: string; lat: number; lng: number } } | undefined
  const addLocation = navState?.addLocation

  // Show success message if location was added
  useEffect(() => {
    if (addLocation) {
      // Clear the state after processing
      window.history.replaceState({}, document.title)
    }
  }, [addLocation])

  // Use bucket list items from constants
  const bucketListItems = BUCKET_LIST_ITEMS

  const filteredItems = bucketListItems.filter(item => {
    const matchesTab = activeTab === 'awaiting' ? !item.isCompleted : item.isCompleted
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.address.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = activeFilter === 'all' || item.category === activeFilter
    return matchesTab && matchesSearch && matchesFilter
  })

  const awaitingCount = bucketListItems.filter(item => !item.isCompleted).length

  const handleItemSelect = (item: BucketListItem) => {
    // Store selected item and return to create page
    const navState = location.state as { 
      returnPath?: string
      preservedStep?: string
      selectedLocation?: any
      selectedDestination?: any
      selectedBucketListItem?: any
      selectedUsers?: any[]
    } | undefined
    navigate(returnPath, {
      state: {
        selectedBucketListItem: item,
        preservedStep: navState?.preservedStep,
        // Preserve all other selections
        selectedLocation: navState?.selectedLocation,
        selectedDestination: navState?.selectedDestination,
        selectedUsers: navState?.selectedUsers,
      },
    })
  }

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 >= 0.5
    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0)

    return (
      <>
        {Array.from({ length: fullStars }).map((_, i) => (
          <span key={`full-${i}`} className="star filled">★</span>
        ))}
        {hasHalfStar && <span className="star half">★</span>}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <span key={`empty-${i}`} className="star empty">★</span>
        ))}
      </>
    )
  }

  return (
    <div className="bucket-list-page">
      <PageHeader
        title="Bucket List"
        showBack
        onBack={() => navigate(returnPath)}
        showInfo
        action={
          <button className="add-button" onClick={() => {}}>
            Add
          </button>
        }
      />
      
      <div className="bucket-list-content">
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
            <div className="search-filter">
              <span className="filter-text">{showAllFilter ? 'All' : activeFilter}</span>
              <button className="filter-icon-button" onClick={() => setShowAllFilter(!showAllFilter)}>
                <FilterIcon width={18} height={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="tabs-section">
          <button
            className={`tab-button ${activeTab === 'awaiting' ? 'active' : ''}`}
            onClick={() => setActiveTab('awaiting')}
          >
            Awaiting ({awaitingCount})
          </button>
          <button
            className={`tab-button ${activeTab === 'completed' ? 'active' : ''}`}
            onClick={() => setActiveTab('completed')}
          >
            Completed
          </button>
        </div>

        <div className="category-filters">
          <button
            className={`category-filter-button ${activeFilter === 'all' ? 'active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            <LocationIcon width={16} height={16} />
            All
          </button>
          <button
            className={`category-filter-button ${activeFilter === 'cafe' ? 'active' : ''}`}
            onClick={() => setActiveFilter('cafe')}
          >
            <CafeIcon width={16} height={16} />
            Cafe & Restaurant
          </button>
          <button
            className={`category-filter-button ${activeFilter === 'tourist' ? 'active' : ''}`}
            onClick={() => setActiveFilter('tourist')}
          >
            <TouristSpotIcon width={16} height={16} />
            Tourist Spot
          </button>
        </div>

        <div className="bucket-list-items">
          {filteredItems.map(item => (
            <div
              key={item.id}
              className="bucket-list-item"
              onClick={() => handleItemSelect(item)}
            >
              <div className="item-image-wrapper">
                <CachedImage src={item.thumbnail} alt={item.name} className="item-image" />
                <div className="flag-overlay">
                  <div className="flag-icon">🇮🇳</div>
                </div>
              </div>
              <div className="item-details">
                <div className="item-name">{item.name}</div>
                <div className="item-address">{item.address}</div>
                <div className="item-stats">
                  <span className="explurge-ins-count">
                    {formatCompactNumber(item.explurgeIns)} Explurge-Ins
                  </span>
                  <span className="stats-separator">|</span>
                  <span className="rating">
                    {item.rating.toFixed(1)} {renderStars(item.rating)}
                  </span>
                </div>
                <div className="item-distance">{item.distance.toFixed(2)} Miles Away</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default BucketListPage

