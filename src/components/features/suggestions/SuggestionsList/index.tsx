import { useSuggestions } from '../../../../hooks'
import './index.css'

const SuggestionsList = () => {
  const { suggestions } = useSuggestions()

  return (
    <div className="suggestions-section">
      <div className="suggestions-header">
        <span className="suggestions-title">Suggested for you</span>
        <button className="see-all-button">See All</button>
      </div>
      <div className="suggestions-list">
        {suggestions.map(user => (
          <div key={user.id} className="suggestion-item">
            <img src={user.avatar} alt={user.username} className="suggestion-avatar" />
            <div className="suggestion-info">
              <div className="suggestion-username">{user.username}</div>
              {user.followedBy ? (
                <div className="suggestion-followed">Followed by {user.followedBy}</div>
              ) : (
                <div className="suggestion-label">Suggested for you</div>
              )}
            </div>
            <button className="follow-link">Follow</button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SuggestionsList

