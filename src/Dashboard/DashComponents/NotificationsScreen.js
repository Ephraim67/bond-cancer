import React, { useState, useRef, useEffect } from 'react';
import NotificationItem from './NotificationItem';
import OptionsMenu from './OptionsMenu';
import '../Dashboard.css'; 
import { IoFilterSharp } from 'react-icons/io5';

const MOCK_NOTIFICATIONS = [
  { id: 1, type: 'join', user: 'Wei Chen', project: 'Final Presentation', status: 'Horizon Shift', time: '8 min ago', read: false },
  { id: 2, type: 'join', user: 'Wei Chen', project: 'Final Presentation', status: 'Horizon Shift', time: '8 min ago', read: false },
  { id: 3, type: 'review', message: 'Pending report requires review.', time: '20 min ago', read: true },
  { id: 4, type: 'join', user: 'Wei Chen', project: 'Final Presentation', status: 'Horizon Shift', time: '8 min ago', read: true },
  { id: 5, type: 'join', user: 'Wei Chen', project: 'Final Presentation', status: 'Horizon Shift', time: '8 min ago', read: false },
  { id: 6, type: 'join', user: 'Wei Chen', project: 'Final Presentation', status: 'Horizon Shift', time: '8 min ago', read: true },
  { id: 7, type: 'join', user: 'Wei Chen', project: 'Final Presentation', status: 'Horizon Shift', time: '8 min ago', read: false },
  { id: 8, type: 'join', user: 'Wei Chen', project: 'Final Presentation', status: 'Horizon Shift', time: '8 min ago', read: true, archived: true },
];

const NotificationsScreen = () => {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
  const [activeTab, setActiveTab] = useState('All');
  const [menuState, setMenuState] = useState({ id: null, position: null });
  const containerRef = useRef(null);

  const filteredNotifications = notifications.filter(notif => {
    if (activeTab === 'Unread') {
      return !notif.read && !notif.archived;
    }
    if (activeTab === 'Archived') {
      return notif.archived;
    }
    return !notif.archived; 
  });

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleToggleMenu = (id, buttonRef) => {
    if (menuState.id === id) {
      setMenuState({ id: null, position: null });
      return;
    }

    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const containerRect = containerRef.current.getBoundingClientRect();

      setMenuState({
        id: id,
        position: {
          top: rect.bottom - containerRect.top + 5, // Position below the button
          right: containerRect.right - rect.right + 10, // Align right side with button
        }
      });
    }
  };

  const handleAction = (action) => {
    const targetId = menuState.id;
    if (!targetId) return;

    setNotifications(prev => prev.map(n => {
      if (n.id === targetId) {
        if (action === 'Mute') {
          // Mute logic (e.g., set a muted flag, not implemented here)
        } else if (action === 'Delete') {
          return null; // Flag for deletion
        } else if (action === 'Hide') {
          return { ...n, archived: true };
        }
      }
      return n;
    }).filter(n => n !== null));

    setMenuState({ id: null, position: null }); // Close menu after action
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target) && menuState.id !== null) {
        setMenuState({ id: null, position: null });
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuState]);

  return (
    <div className="notifications-container-wrapper">
      <div className="notifications-container" ref={containerRef}>
        <div className="notifications-header">
          <h2>Notifications</h2>
          <button className="mark-all-btn" onClick={handleMarkAllRead}>
            Mark all as read
          </button>
        </div>
        
        {/* Filter Tabs */}
        <div className="notifications-filters">
          <div className="tab-group">
            {['All', 'Unread', 'Archived'].map(tab => (
              <button
                key={tab}
                className={`filter-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <IoFilterSharp className="filter-icon" />
        </div>

        {/* Notification List */}
        <div className="notification-list">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map(notif => (
              <NotificationItem
                key={notif.id}
                notification={notif}
                menuOpen={menuState.id === notif.id}
                onToggleMenu={handleToggleMenu}
              />
            ))
          ) : (
            <div className="empty-state">No notifications in this category.</div>
          )}
        </div>
      </div>
      
      {/* Options Menu (Renders conditionally based on menuState) */}
      {menuState.id !== null && menuState.position && (
        <OptionsMenu position={menuState.position} onAction={handleAction} />
      )}
    </div>
  );
};

export default NotificationsScreen;