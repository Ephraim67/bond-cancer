// NotificationItem.js

import React, { useRef } from 'react';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { FaCheckCircle } from 'react-icons/fa';

const NotificationItem = ({ notification, menuOpen, onToggleMenu }) => {
  const threeDotsRef = useRef(null);
  
  // Determine the status class (e.g., 'unread', 'success', 'warning')
  // We'll primarily use 'unread' for the red dot, and 'success' for general read/active.
  const getStatusClass = () => {
    if (!notification.read) return 'unread'; // Red dot for unread
    if (notification.type === 'join') return 'success'; // Green dot for join/success (example)
    return '';
  }

  // Conditionally render based on notification type
  const renderContent = () => {
    if (notification.type === 'join') {
      return (
        <p>
          <span className="notif-user">{notification.user}</span> joined to{' '}
          <span className="notif-project">{notification.project}</span>
        </p>
      );
    }
    if (notification.type === 'review') {
      return (
        <div className="review-notif-content">
          <p>{notification.message}</p>
          <button className="review-btn">Review Report</button>
        </div>
      );
    }
    return <p>{notification.message || 'New activity'}</p>;
  };

  const isReview = notification.type === 'review';
  const isUnread = !notification.read;

  return (
    <div className={`notification-item ${isUnread ? 'unread' : ''} ${isReview ? 'review-type' : ''}`}>
      <div className="notif-left">
        {isReview ? (
          <i className="fas fa-bell"></i> // Placeholder for bell icon
        ) : (
          <div className="avatar-wrapper">
            <img 
              src={`https://i.pravatar.cc/150?img=${notification.id}`} // Dummy avatar
              alt={notification.user} 
              className="notif-avatar" 
            />
            {/* The Status Indicator Circle */}
            <span className={`status-indicator ${getStatusClass()}`}></span>
          </div>
        )}
      </div>
      <div className="notif-center">
        {renderContent()}
        <div className="notif-meta">
          <span className="notif-time">{notification.time}</span>
          {!isReview && (
            <>
              <FaCheckCircle className="status-icon" />
              <span className="notif-status">{notification.status}</span>
            </>
          )}
        </div>
      </div>
      <div className="notif-right">
        <button 
          ref={threeDotsRef}
          className={`dots-btn ${menuOpen ? 'active' : ''}`} 
          onClick={() => onToggleMenu(notification.id, threeDotsRef)}
        >
          <BsThreeDotsVertical />
        </button>
      </div>
    </div>
  );
};

export default NotificationItem;