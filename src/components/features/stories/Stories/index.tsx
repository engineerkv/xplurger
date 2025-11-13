import { useStories } from '../../../../hooks'
import './index.css'

const Stories = () => {
  const { stories } = useStories()

  return (
    <div className="stories-container">
      <div className="stories-scroll">
        {stories.map(story => (
          <div key={story.id} className="story-item">
            <div className={`story-avatar-wrapper ${story.isViewed ? 'viewed' : ''}`}>
              <img src={story.avatar} alt={story.username} className="story-avatar" />
            </div>
            <div className="story-username">{story.username}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Stories

