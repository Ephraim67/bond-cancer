import React, { useState } from 'react';
import { Mail, Archive, Flag, Trash2, Info, ToggleLeft, Phone, Search, Send, Mic, Paperclip, Smile, MoreVertical } from 'lucide-react';

const styles = `
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.msg-container {
  display: flex;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', sans-serif;
  background-color: #f5f5f5;
}

.msg-sidebar {
  width: 400px;
  background: white;
  border-right: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.msg-sidebar-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 16px;
  border-bottom: 1px solid #e5e7eb;
  flex-wrap: wrap;
}

.msg-icon-btn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px;
  background: transparent;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
  color: #000;
  transition: all 0.2s;
}

.msg-icon-btn svg{
    font-size:9px;
}
.msg-icon-btn span{
    color:#333;
}
.msg-icon-btn:hover {
  background: #f9fafb;
}

.msg-delete-btn {
  color: #ef4444;
}

.msg-search-container {
  position: relative;
  padding: 16px;
  border-bottom: 1px solid #e5e7eb;
}

.msg-search-icon {
  position: absolute;
  left: 28px;
  top: 50%;
  transform: translateY(-50%);
  color: #9ca3af;
}

.msg-search-input {
  width: 100%;
  padding: 10px 12px 10px 36px;
  border: 1px solid #e5e7eb;
  border-radius: 6px;
  font-size: 14px;
  outline: none;
}

.msg-search-input:focus {
  border-color: #3b82f6;
}

.msg-conversation-list {
  flex: 1;
  overflow-y: auto;
}

.msg-conversation-item {
  display: flex;
  align-items: flex-start;
  padding: 16px;
  border-bottom: 1px solid #f3f4f6;
  cursor: pointer;
  transition: background 0.2s;
  gap: 12px;
}

.msg-conversation-item:hover {
  background: #f9fafb;
}

.msg-conversation-item.msg-selected {
  background: #eff6ff;
  border-left: 3px solid #3b82f6;
}

.msg-checkbox-container {
  display: flex;
  align-items: center;
  padding-top: 4px;
}

.msg-checkbox {
  width: 16px;
  height: 16px;
  cursor: pointer;
}

.msg-avatar-group {
  display: flex;
  position: relative;
  min-width: 48px;
}

.msg-avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 600;
  color: white;
  border: 2px solid white;
}

.msg-avatar-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
  z-index: 2;
}

.msg-avatar-secondary {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  margin-left: -12px;
  z-index: 1;
}

.msg-avatar-small {
  width: 32px;
  height: 32px;
  font-size: 11px;
}

.msg-avatar-tiny {
  width: 20px;
  height: 20px;
  font-size: 9px;
  margin-right: 8px;
}

.msg-conversation-content {
  flex: 1;
  min-width: 0;
}

.msg-conversation-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 4px;
}

.msg-conversation-name {
  font-size: 14px;
  font-weight: 600;
  color: #111827;
  margin: 0;
}

.msg-conversation-date {
  font-size: 12px;
  color: #9ca3af;
  white-space: nowrap;
}

.msg-conversation-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}

.msg-conversation-preview {
  font-size: 13px;
  color: #6b7280;
  margin: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
}

.msg-badge {
  background: #22c55e;
  color: white;
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 10px;
  font-weight: 500;
  white-space: nowrap;
}

.msg-status-container {
  display: flex;
  align-items: center;
  gap: 6px;
}

.msg-status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
}

.msg-status-text {
  font-size: 12px;
  color: #6b7280;
}

.msg-chat-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: white;
}

.msg-chat-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-bottom: 1px solid #e5e7eb;
}

.msg-chat-header-left {
  display: flex;
  align-items: center;
  gap: 12px;
}

.msg-chat-header-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.msg-chat-title {
  font-size: 16px;
  font-weight: 600;
  color: #111827;
  margin: 0;
}

.msg-chat-header-actions {
  display: flex;
  gap: 8px;
}

.msg-header-icon-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  cursor: pointer;
  color: #6b7280;
  transition: all 0.2s;
}

.msg-header-icon-btn:hover {
  background: #f9fafb;
  color: #111827;
}

.msg-messages-container {
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  background: #f9fafb;
}

.msg-message {
  margin-bottom: 16px;
}

.msg-message-notification {
  text-align: center;
}

.msg-notification-text {
  font-size: 12px;
  color: #9ca3af;
  margin: 8px 0;
}

.msg-received-group {
  display: flex;
  gap: 8px;
  align-items: flex-start;
}

.msg-bubble-wrapper {
  position: relative;
}

.msg-bubble {
  padding: 12px 16px;
  border-radius: 18px;
  font-size: 14px;
  max-width: 400px;
  word-wrap: break-word;
}

.msg-bubble-received {
  background: white;
  color: #111827;
  border-bottom-left-radius: 4px;
}

.msg-sent-group {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  align-items: flex-end;
}

.msg-bubble-sent {
  background: #3b82f6;
  color: white;
  border-bottom-right-radius: 4px;
}

.msg-bubble-multiple {
  display: flex;
  align-items: center;
  margin-bottom: 4px;
}

.msg-reaction {
  font-size: 16px;
  position: absolute;
  bottom: -8px;
  right: 8px;
  background: white;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.msg-sent-group .msg-reaction {
  left: 8px;
  right: auto;
}

.msg-input-container {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 24px;
  border-top: 1px solid #e5e7eb;
  background: white;
}

.msg-input-icon-btn {
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: transparent;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  color: #6b7280;
  transition: all 0.2s;
}

.msg-input-icon-btn:hover {
  background: #f3f4f6;
  color: #111827;
}

.msg-input-field {
  flex: 1;
  padding: 12px 16px;
  border: 1px solid #e5e7eb;
  border-radius: 24px;
  font-size: 14px;
  outline: none;
}

.msg-input-field:focus {
  border-color: #3b82f6;
}

@media (max-width: 1024px) {
  .msg-sidebar {
    width: 320px;
  }
  
  .msg-bubble {
    max-width: 300px;
  }
}

@media (max-width: 768px) {
  .msg-container {
    flex-direction: column;
  }
  
  .msg-sidebar {
    width: 100%;
    height: 50vh;
  }
  
  .msg-chat-area {
    height: 50vh;
  }
  
  .msg-sidebar-header {
    gap: 4px;
  }
  
  .msg-icon-btn {
    padding: 4px;
    font-size: 12px;
  }
  
  .msg-conversation-item {
    padding: 12px;
  }
  
  .msg-bubble {
    max-width: 250px;
  }
}

@media (max-width: 480px) {
  .msg-sidebar-header {
    padding: 12px;
  }
  
  .msg-icon-btn span {
    display: none;
  }
  
  .msg-icon-btn {
    padding: 8px;
  }
  
  .msg-conversation-name {
    font-size: 13px;
  }
  
  .msg-conversation-preview {
    font-size: 12px;
  }
  
  .msg-chat-header {
    padding: 12px 16px;
  }
  
  .msg-messages-container {
    padding: 16px;
  }
  
  .msg-input-container {
    padding: 12px 16px;
  }
  
  .msg-bubble {
    max-width: 200px;
    font-size: 13px;
  }
}
`;

const MessagingInterface = () => {
  const [selectedChat, setSelectedChat] = useState(0);

  const conversations = [
    {
      id: 1,
      names: "Michael Chen & Lisa Rodriguez",
      avatar1: "MC",
      avatar2: "LR",
      message: "Can we reschedule our meeting to next Tuesday?",
      date: "15-Oct-2025",
      status: "Active",
      statusColor: "#22c55e",
      badge: "3 new"
    },
    {
      id: 2,
      names: "James Smith & Jessica Ben",
      avatar1: "JS",
      avatar2: "JB",
      message: "Perfect! See you at the conference tomorrow.",
      date: "15-Oct-2025",
      status: "Flagged",
      statusColor: "#ef4444",
      badge: null
    },
    {
      id: 3,
      names: "Georgina Mike & Betty Jack",
      avatar1: "GM",
      avatar2: "BJ",
      message: "Can we reschedule our meeting to next Tuesday?",
      date: "15-Oct-2025",
      status: "Archived",
      statusColor: "#f59e0b",
      badge: "3 new"
    },
    {
      id: 4,
      names: "Michael Chen & Lisa Rodriguez",
      avatar1: "MC",
      avatar2: "LR",
      message: "Hi! I sent you the updated schedule by tomorrow morning.",
      date: "15-Oct-2025",
      status: "Active",
      statusColor: "#22c55e",
      badge: "3 new"
    },
    {
      id: 5,
      names: "Michael Chen & Lisa Rodriguez",
      avatar1: "MC",
      avatar2: "LR",
      message: "Can we reschedule our meeting to next Tuesday?",
      date: "15-Oct-2025",
      status: "Active",
      statusColor: "#22c55e",
      badge: "3 new"
    },
    {
      id: 6,
      names: "Michael Chen & Lisa Rodriguez",
      avatar1: "MC",
      avatar2: "LR",
      message: "Can we reschedule our meeting to",
      date: "15-Oct-2025",
      status: "Active",
      statusColor: "#22c55e",
      badge: null
    }
  ];

  const messages = [
    { id: 1, type: 'notification', text: 'You reacted to their story' },
    { id: 2, type: 'received', text: "We're at the Drunken Clam!" },
    { id: 3, type: 'sent', text: 'Be there in 10', hasReaction: true },
    { id: 4, type: 'notification', text: 'December 31, 2999 9:22 pm' },
    { id: 5, type: 'notification', text: 'You reacted to their story' },
    { id: 6, type: 'received', text: 'Man, you...uh... you really disappointed on us.', hasReaction: true },
    { id: 7, type: 'notification', text: 'You reacted to their story' },
    { id: 8, type: 'received', text: 'Man, you...uh... you really disappointed on us.', hasReaction: true },
    { id: 9, type: 'sent', text: "Shoot I'm sorry. I kind of cryogenically froze myself for 1000 years 😬" }
  ];

  return (
    <>
      <style>{styles}</style>
      <div className="msg-container">
      {/* Left Sidebar */}
      <div className="msg-sidebar">
        <div className="msg-sidebar-header">
          <button className="msg-icon-btn">
            <Mail size={15} />
            <span>Sort</span>
          </button>
          <button className="msg-icon-btn">
            <Archive size={15} />
            <span>Archive</span>
          </button>
          <button className="msg-icon-btn">
            <Flag size={15} />
            <span>Report</span>
          </button>
          <button className="msg-icon-btn">
            <Flag size={15} />
            <span>Flag</span>
          </button>
          <button className="msg-icon-btn msg-delete-btn">
            <Trash2 size={15} />
            <span>Delete</span>
          </button>
        </div>

        <div className="msg-search-container">
          <Search size={15} className="msg-search-icon" />
          <input type="text" placeholder="Search Messages" className="msg-search-input" />
        </div>

        <div className="msg-conversation-list">
          {conversations.map((conv, index) => (
            <div
              key={conv.id}
              className={`msg-conversation-item ${selectedChat === index ? 'msg-selected' : ''}`}
              onClick={() => setSelectedChat(index)}
            >
              <div className="msg-checkbox-container">
                <input type="checkbox" className="msg-checkbox" />
              </div>
              
              <div className="msg-avatar-group">
                <div className="msg-avatar msg-avatar-primary">{conv.avatar1}</div>
                <div className="msg-avatar msg-avatar-secondary">{conv.avatar2}</div>
              </div>

              <div className="msg-conversation-content">
                <div className="msg-conversation-header">
                  <h3 className="msg-conversation-name">{conv.names}</h3>
                  <span className="msg-conversation-date">{conv.date}</span>
                </div>
                <div className="msg-conversation-footer">
                  <p className="msg-conversation-preview">{conv.message}</p>
                  {conv.badge && <span className="msg-badge">{conv.badge}</span>}
                </div>
                <div className="msg-status-container">
                  <span className="msg-status-dot" style={{ backgroundColor: conv.statusColor }}></span>
                  <span className="msg-status-text">{conv.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Right Chat Area */}
      <div className="msg-chat-area">
        <div className="msg-chat-header">
          <div className="msg-chat-header-left">
            <div className="msg-avatar-group">
              <div className="msg-avatar msg-avatar-primary">MC</div>
              <div className="msg-avatar msg-avatar-secondary">LR</div>
            </div>
            <div className="msg-chat-header-info">
              <h2 className="msg-chat-title">Michael Chen & Lisa Rodriguez</h2>
              <div className="msg-status-container">
                <span className="msg-status-dot" style={{ backgroundColor: '#22c55e' }}></span>
                <span className="msg-status-text">Active</span>
              </div>
            </div>
          </div>
          <div className="msg-chat-header-actions">
            <button className="msg-header-icon-btn">
              <Info size={20} />
            </button>
            <button className="msg-header-icon-btn">
              <ToggleLeft size={20} />
            </button>
            <button className="msg-header-icon-btn">
              <Phone size={20} />
            </button>
          </div>
        </div>

        <div className="msg-messages-container">
          {messages.map((msg) => (
            <div key={msg.id} className={`msg-message msg-message-${msg.type}`}>
              {msg.type === 'notification' && (
                <p className="msg-notification-text">{msg.text}</p>
              )}
              {msg.type === 'received' && (
                <div className="msg-received-group">
                  <div className="msg-avatar msg-avatar-small">MC</div>
                  <div className="msg-bubble-wrapper">
                    <div className="msg-bubble msg-bubble-received">
                      {msg.text}
                    </div>
                    {msg.hasReaction && <span className="msg-reaction">❤️</span>}
                  </div>
                </div>
              )}
              {msg.type === 'sent' && (
                <div className="msg-sent-group">
                  {msg.hasReaction && <span className="msg-reaction">❤️</span>}
                  <div className="msg-bubble msg-bubble-sent">{msg.text}</div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="msg-input-container">
          <button className="msg-input-icon-btn">
            <Smile size={20} />
          </button>
          <button className="msg-input-icon-btn">
            <Paperclip size={20} />
          </button>
          <input type="text" placeholder="Type a message" className="msg-input-field" />
          <button className="msg-input-icon-btn">
            <Mic size={20} />
          </button>
          <button className="msg-input-icon-btn">
            <MoreVertical size={20} />
          </button>
        </div>
      </div>
    </div>
    </>
  );
};

export default MessagingInterface;