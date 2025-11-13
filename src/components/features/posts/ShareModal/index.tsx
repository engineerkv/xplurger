import { useState } from 'react'
import CachedImage from '../../../shared/CachedImage'
import './index.css'

interface ShareModalProps {
  isOpen: boolean
  onClose: () => void
  postId?: string
}

const ShareModal = ({ isOpen, onClose }: ShareModalProps) => {
  const [searchQuery, setSearchQuery] = useState('')

  // Dummy contacts for direct share
  const contacts = [
    { id: '1', name: 'contact_user_1', avatar: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200` },
    { id: '2', name: 'contact_user_2', avatar: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200` },
    { id: '3', name: 'contact_user_3', avatar: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200` },
    { id: '4', name: 'contact_user_4', avatar: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200` },
    { id: '5', name: 'contact_user_5', avatar: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200` },
    { id: '6', name: 'contact_user_6', avatar: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200` },
    { id: '7', name: 'contact_user_7', avatar: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200` },
    { id: '8', name: 'contact_user_8', avatar: `https://picsum.photos/id/${Math.floor(Math.random() * 500) + 1}/200/200` },
  ]

  const shareOptions = [
    { id: 'copy', label: 'Copy Link', icon: '🔗' },
    { id: 'facebook', label: 'Facebook', icon: '📘' },
    { id: 'messenger', label: 'Messenger', icon: '💬' },
    { id: 'whatsapp', label: 'WhatsApp', icon: '💚' },
    { id: 'email', label: 'Email', icon: '📧' },
    { id: 'threads', label: 'Threads', icon: '🧵' },
  ]

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleShare = (type: string) => {
    // Handle share action
    console.log(`Sharing via ${type}`)
    if (type === 'copy') {
      navigator.clipboard.writeText(window.location.href).then(() => {
        // Could show a toast notification here
      })
    }
    onClose()
  }

  const handleDirectShare = (contactId: string) => {
    // Handle direct share to contact
    console.log(`Sharing to contact ${contactId}`)
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="share-modal-overlay" onClick={onClose}>
      <div className="share-modal" onClick={e => e.stopPropagation()}>
        <div className="share-modal-header">
          <button className="share-close-button" onClick={onClose} aria-label="Close">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
          <h2 className="share-modal-title">Share</h2>
          <div style={{ width: '24px' }} />
        </div>

        <div className="share-modal-content">
          <div className="share-search-container">
            <div className="share-search-wrapper">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="search-icon">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                type="text"
                className="share-search-input"
                placeholder="Search"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="share-contacts-section">
            <div className="share-contacts-list">
              {filteredContacts.map(contact => (
                <button
                  key={contact.id}
                  className="share-contact-item"
                  onClick={() => handleDirectShare(contact.id)}
                >
                  <CachedImage src={contact.avatar} alt={contact.name} className="share-contact-avatar" width={56} height={56} />
                  <span className="share-contact-name">{contact.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="share-options-section">
            <div className="share-options-list">
              {shareOptions.map(option => (
                <button
                  key={option.id}
                  className="share-option-item"
                  onClick={() => handleShare(option.id)}
                >
                  <div className="share-option-icon">{option.icon}</div>
                  <span className="share-option-label">{option.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ShareModal

