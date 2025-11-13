import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { PageHeader } from '../../components/layout'
import CachedImage from '../../components/shared/CachedImage'
import { formatCompactNumber } from '../../utils/formatNumber'
import { SearchIcon, LocationIcon } from '../../assets/svg'
import { TRAVELING_TO_DESTINATIONS, type TravelingToDestination } from '../../constants/data'
import './index.css'

const TravelingToPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [searchQuery, setSearchQuery] = useState('')

  // Get return path from location state, default to create page
  const returnPath = (location.state as { returnPath?: string })?.returnPath || '/create'

  // Use destinations from constants
  const destinations = TRAVELING_TO_DESTINATIONS

  const bucketListItems = destinations.filter(d => d.isBucketList)
  const otherDestinations = destinations.filter(d => !d.isBucketList)

  const filteredBucketList = bucketListItems.filter(d =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.location.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const filteredOther = otherDestinations.filter(d =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.location.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleDestinationSelect = (selectedDestination: TravelingToDestination) => {
    // Store selected destination and return to create page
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
        selectedDestination: selectedDestination,
        preservedStep: navState?.preservedStep,
        // Preserve all other selections
        selectedLocation: navState?.selectedLocation,
        selectedBucketListItem: navState?.selectedBucketListItem,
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

  const renderDestinationItem = (destination: TravelingToDestination) => (
    <div
      key={destination.id}
      className="destination-item"
      onClick={() => handleDestinationSelect(destination)}
    >
      <div className="destination-thumbnail">
        <CachedImage src={destination.thumbnail} alt={destination.name} className="thumbnail-image" />
      </div>
      <div className="destination-details">
        <div className="destination-name">{destination.name}</div>
        {destination.location && (
          <div className="destination-location">{destination.location}</div>
        )}
        <div className="destination-stats">
          {destination.isBucketList ? (
            <span className="explurge-ins-count">
              {formatCompactNumber(destination.explurgeIns)} Explurge-Ins
            </span>
          ) : (
            <>
              <span className="explurge-ins-count">
                {formatCompactNumber(destination.explurgeIns)} Explurge-Ins
              </span>
              {destination.rating !== undefined && (
                <>
                  <span className="stats-separator">|</span>
                  <span className="rating">
                    {destination.rating.toFixed(1)} {renderStars(destination.rating)}
                  </span>
                </>
              )}
            </>
          )}
        </div>
        <div className="destination-distance">{destination.distance.toFixed(2)} Miles Away</div>
      </div>
    </div>
  )

  return (
    <div className="traveling-to-page">
      <PageHeader title="Traveling To" showBack onBack={() => navigate(returnPath)} />
      
      <div className="traveling-to-content">
        <div className="search-section">
          <div className="search-bar">
            <LocationIcon width={20} height={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search"
              className="search-input"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
            <SearchIcon width={20} height={20} className="search-icon-right" />
          </div>
        </div>

        {filteredBucketList.length > 0 && (
          <div className="section">
            <div className="section-title">Bucket List (Not Explurged-In Yet)</div>
            <div className="destinations-list">
              {filteredBucketList.map(renderDestinationItem)}
            </div>
          </div>
        )}

        {filteredOther.length > 0 && (
          <div className="section">
            <div className="section-title">Other Destinations</div>
            <div className="destinations-list">
              {filteredOther.map(renderDestinationItem)}
            </div>
          </div>
        )}
      </div>
    </div>
  )



}
export default TravelingToPage

