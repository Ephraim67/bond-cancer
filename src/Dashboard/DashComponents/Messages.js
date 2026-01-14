// components/Messages/Messages.js
import React from 'react';
import '../Dashboard.css';

const Messages = () => {
  return (
    <div className="messages-section">
      <div className="messages-header">
        <h2>Messages</h2>
        <button className="refresh-btn">🔄 Refresh</button>
      </div>
      
      <div className="message-stats">
        <div className="stat-item">
          <div className="stat-icon">📧</div>
          <div className="stat-label">Total</div>
        </div>
        <div className="stat-item">
          <div className="stat-icon">📩</div>
          <div className="stat-label">Unread</div>
        </div>
        <div className="stat-item">
          <div className="stat-icon">📨</div>
          <div className="stat-label">Recent</div>
        </div>
      </div>
    </div>
  );
};

export default Messages;