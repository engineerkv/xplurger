import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { PageHeader } from '../../components/layout'
import CachedImage from '../../components/shared/CachedImage'
import { formatCompactNumber } from '../../utils/formatNumber'
import { SearchIcon, LocationIcon, CafeIcon, TouristSpotIcon } from '../../assets/svg'
import './index.css'

interface Location {
  id: string
  name: string
  address: string
  thumbnail: string
  explurgeIns: number
  rating?: number
  distance: number
  category?: 'cafe' | 'tourist' | 'all'
}

const ExplurgeInPage = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const [searchQuery, setSearchQuery] = useState('')
  const [activeFilter, setActiveFilter] = useState<'all' | 'cafe' | 'tourist'>('all')

  // Get return path from location state, default to create page
  const returnPath = (location.state as { returnPath?: string })?.returnPath || '/create'

  // Dummy locations data
  const locations: Location[] = [
    {
      id: '1',
      name: 'Rajwadi Rajputana Nonveg Restaurant',
      address: 'circle, opp. Hp pump, Raipura, Kota, Rajasthan 324004, India',
      thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
      explurgeIns: 1,
      rating: 4.8,
      distance: 0.04,
      category: 'cafe',
    },
    {
      id: '2',
      name: 'Vpirates café & rooftop',
      address: '1st Floor, PANA DEVI TOWER, PANI KI TANKI K PASS, chowraha, Raipura',
      thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
      explurgeIns: 0,
      rating: 5.3,
      distance: 0.07,
      category: 'cafe',
    },
    {
      id: '3',
      name: 'Hotel maa ratan palace',
      address: '5V2W+C82, Thekra, Kota, Rajasthan 324004, India',
      thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
      explurgeIns: 0,
      rating: 4.3,
      distance: 0.15,
      category: 'cafe',
    },
    {
      id: '4',
      name: 'Raj marriage garden',
      address: '4WW4+W66, Gayatri Vihar, Raipura, Kota, Rajasthan 324004, India',
      thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
      explurgeIns: 0,
      rating: 2.0,
      distance: 0.52,
      category: 'tourist',
    },
    {
      id: '5',
      name: 'Crocodile view point',
      address: '5W62+QX, Rajnagar, Rajasthan 324003, India',
      thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
      explurgeIns: 0,
      rating: 3.0,
      distance: 0.79,
      category: 'tourist',
    },
    {
      id: '6',
      name: 'Green farm resort',
      address: '5W76+7MM, Rajnagar, Kanwarpura, Rajasthan 324004, India',
      thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
      explurgeIns: 0,
      rating: 5.3,
      distance: 1.18,
      category: 'tourist',
    },
    {
      id: '7',
      name: 'Turning Point by Anand shekhawati',
      address: '4WR8+66W, Dhakarkheri, Rajasthan 324004, India',
      thumbnail: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200`,
      explurgeIns: 0,
      rating: 4.5,
      distance: 1.29,
      category: 'cafe',
    },
  ]

  const filteredLocations = locations.filter(location => {
    const matchesSearch = location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      location.address.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = activeFilter === 'all' || location.category === activeFilter
    return matchesSearch && matchesFilter
  })

  const handleLocationSelect = (selectedLocation: Location) => {
    // Store selected location and return to create page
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
        selectedLocation: selectedLocation,
        preservedStep: navState?.preservedStep,
        // Preserve all other selections
        selectedDestination: navState?.selectedDestination,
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

  return (
    <div className="explurge-in-page">
      <PageHeader title="Explurge-In" showBack onBack={() => navigate(returnPath)} />
      
      <div className="explurge-in-content">
        <div className="search-section">
          <div className="search-bar">
            <SearchIcon width={20} height={20} className="search-icon" />
            <input
              type="text"
              placeholder="Search a location within 50 miles"
              className="search-input"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="filter-buttons">
            <button
              className={`filter-button ${activeFilter === 'all' ? 'active' : ''}`}
              onClick={() => setActiveFilter('all')}
            >
              <LocationIcon width={16} height={16} />
              All
            </button>
            <button
              className={`filter-button ${activeFilter === 'cafe' ? 'active' : ''}`}
              onClick={() => setActiveFilter('cafe')}
            >
              <CafeIcon width={16} height={16} />
              Cafe & Restaurant
            </button>
            <button
              className={`filter-button ${activeFilter === 'tourist' ? 'active' : ''}`}
              onClick={() => setActiveFilter('tourist')}
            >
              <TouristSpotIcon width={16} height={16} />
              Tourist Spot
            </button>
          </div>
        </div>

        <div className="locations-list">
          {filteredLocations.map(location => (
            <div
              key={location.id}
              className="location-item"
              onClick={() => handleLocationSelect(location)}
            >
              <div className="location-thumbnail">
                <CachedImage src={location.thumbnail} alt={location.name} className="thumbnail-image" />
              </div>
              <div className="location-details">
                <div className="location-name">{location.name}</div>
                <div className="location-address">{location.address}</div>
                <div className="location-stats">
                  {location.explurgeIns > 0 ? (
                    <>
                      <span className="explurge-ins-count">
                        {formatCompactNumber(location.explurgeIns)} Explurge-In
                      </span>
                      {location.rating !== undefined && (
                        <>
                          <span className="stats-separator">|</span>
                          <span className="rating">
                            {location.rating.toFixed(1)} {renderStars(location.rating)}
                          </span>
                        </>
                      )}
                    </>
                  ) : (
                    <>
                      <span className="first-explurge">Be the first to Explurge-In</span>
                      {location.rating !== undefined && (
                        <>
                          <span className="stats-separator">|</span>
                          <span className="rating">
                            {location.rating.toFixed(1)} {renderStars(location.rating)}
                          </span>
                        </>
                      )}
                    </>
                  )}
                </div>
                <div className="location-distance">{location.distance.toFixed(2)} Miles Away</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )



}
export default ExplurgeInPage

