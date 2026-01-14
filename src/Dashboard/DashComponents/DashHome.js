// components/Dashboard/Dashboard.js
import React from 'react';
import '../Dashboard.css';
import CurrentMatch from './CurrentMatch';
import ResourcesSection from './ResourcesSection';
import Messaging from './Messaging';
import { BsChatSquareText } from "react-icons/bs";


const DashHome = () => {
  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div className="welcome-section">
          <h1>Hello Moni!</h1>
          <p>Here's your journey today</p>
        </div>
        <div className="header-icon">
          <span className="message-icon"><BsChatSquareText/></span>
          <span className='abs-num'>9</span>
        </div>
      </div>
      
      <div className="dashboard-content">
        <div className="left-column">
          <CurrentMatch />
          <ResourcesSection />
        </div>
        
        <div className="right-column">
          <Messaging />
        </div>
      </div>
    </div>
  );
};

export default DashHome;