import { useState, useRef, useEffect } from 'react'
import { useUser, useMessages } from '../../hooks'
import { PageHeader } from '../../components/layout'
import './index.css'

const MessagesPage = () => {
  const { user } = useUser()
  const { chats, activeChat, activeChatId, setActiveChat, sendMessage } = useMessages()
  const [messageText, setMessageText] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (activeChatId && chats.length > 0 && !activeChat) {
      setActiveChat(chats[0].id)
    }
  }, [activeChatId, chats, activeChat, setActiveChat])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [activeChat?.messages])

  const handleSendMessage = () => {
    if (!messageText.trim() || !activeChatId || !user) return

    const newMessage = {
      id: `msg-${Date.now()}`,
      senderId: user.id,
      senderName: user.username,
      senderAvatar: user.avatar,
      text: messageText,
      timestamp: new Date().toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }),
      type: 'text' as const,
    }

    sendMessage(activeChatId, newMessage)
    setMessageText('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  return (
    <div className="messages-page">
      <PageHeader title="Messages" />
      <div className="messages-container">
        {/* Left Panel - Chat List */}
        <div className="messages-sidebar">
          {/* Chat List */}
          <div className="chat-list">
            {chats.map(chat => (
              <div
                key={chat.id}
                className={`chat-item ${activeChatId === chat.id ? 'active' : ''}`}
                onClick={() => setActiveChat(chat.id)}
              >
                <img src={chat.avatar} alt={chat.name} className="chat-avatar" />
                <div className="chat-info">
                  <div className="chat-name-row">
                    <span className="chat-name">{chat.name}</span>
                    {chat.unread && <span className="unread-dot" />}
                    <div className="chat-time">{chat.lastMessageTime}</div>
                  </div>
                  <div className="chat-last-message">{chat.lastMessage}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel - Active Chat */}
        {activeChat ? (
          <div className="chat-view">
            <div className="chat-view-header">
              <div className="chat-view-user">
                <img src={activeChat.avatar} alt={activeChat.name} className="chat-view-avatar" />
                <div>
                  <div className="chat-view-name">{activeChat.name}</div>
                  <div className="chat-view-username">{activeChat.username}</div>
                </div>
              </div>
            </div>

            <div className="chat-messages">
              {activeChat.messages.map(message => (
                <div key={message.id} className="message-item">
                  {message.senderAvatar && (
                    <img
                      src={message.senderAvatar}
                      alt={message.senderName}
                      className="message-avatar"
                    />
                  )}
                  <div className="message-content">
                    {message.text && <div className="message-text">{message.text}</div>}
                    {message.image && (
                      <img src={message.image} alt="Message" className="message-image" />
                    )}
                    {message.reactions && message.reactions.length > 0 && (
                      <div className="message-reactions">
                        {message.reactions.map((reaction, idx) => (
                          <span key={idx} className="reaction-emoji">
                            {reaction}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="message-time">{message.timestamp}</div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            <div className="chat-input-container">
              <div className="chat-input-wrapper">
                <input
                  type="text"
                  placeholder="Message..."
                  className="chat-input"
                  value={messageText}
                  onChange={e => setMessageText(e.target.value)}
                  onKeyPress={handleKeyPress}
                />
                {/* <div className="chat-input-actions">
                  <button className="input-action-button emoji-button" aria-label="Emoji" type="button">
                    😊
                  </button>
                  <button className="input-action-button" aria-label="Voice" type="button">
                    🎤
                  </button>
                  <button className="input-action-button" aria-label="Gallery" type="button">
                    🖼️
                  </button>
                  <button className="input-action-button" aria-label="Camera" type="button">
                    📷
                  </button>
                  <button className="input-action-button heart-button" aria-label="Like" type="button">
                    ❤️
                  </button>
                </div> */}
              </div>
            </div>
          </div>
        ) : (
          <div className="chat-view-empty">
            <div className="empty-state">
              <svg
                width="64"
                height="64"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              <p>Select a conversation to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )



}
export default MessagesPage
