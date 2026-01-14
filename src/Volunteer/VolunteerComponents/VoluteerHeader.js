// DashHeader.js

import React, { useState, useRef, useEffect } from 'react';
import { FaRegBell } from "react-icons/fa6";
import { MdKeyboardArrowDown } from "react-icons/md";
import { IoSearchOutline } from "react-icons/io5";

import ellipse from "../../Assets/Ellipse 31.png";
import NotificationsScreen from './NotificationsScreen';
import clip from '../../Assets/Clip path group.png'


const VolunteerHeader = () => {
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(null);

  // Toggle the visibility of the notification screen
  const toggleNotifications = () => {
    setShowNotifications(prev => !prev);
  };

  // Close the popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Check if the click is outside the notification popup and the bell icon itself
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        // Find the bell icon by class name (or use another ref if possible)
        const bellIcon = document.querySelector('.notification-icon');
        if (bellIcon && !bellIcon.contains(event.target)) {
          setShowNotifications(false);
        }
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [notificationRef]);


  return (
    <header className="dash-header">
      <div className="header-left">
        <nav className="nav-item">
          <span>Dashboard</span>
        </nav>
      </div>
      
      <div className="header-center">
        <div className="search-bar">
          <input type="text" placeholder="Search..." />
          <span className="search-icon"><IoSearchOutline /></span>
        </div>
      </div>
      
      <div className="header-right">
        {/* Notification Icon and Popup Container */}
        <div className="notification-bell-container">
          <FaRegBell 
            className={`notification-icon ${showNotifications ? 'active' : ''}`}
            onClick={toggleNotifications}
          />

          {showNotifications && (
            // The popup is positioned absolutely relative to the parent (notification-bell-container)
            <div className="notification-popup-wrapper" ref={notificationRef}>
              {/* NotificationsScreen is rendered here */}
              <NotificationsScreen isPopup={true} />
            </div>
          )}
        </div>

        <div className="language-selector">
          <span className="flag"><img src={clip} alt='img'/></span>
          <span className='eng'>English</span>
          <span className="dropdown-arrow"><MdKeyboardArrowDown/></span>
        </div>
        <div className="user-profile">
          <img src={ellipse} alt="Moni Roy" className="profile-img" />
          <div className="user-info">
            <span className="user-name">Moni Roy</span>
            <span className="user-role">Volunteer</span>
          </div>
          <span className="dropdown-arrow"><MdKeyboardArrowDown/></span>
        </div>
      </div>
    </header>
  );
};

export default VolunteerHeader;