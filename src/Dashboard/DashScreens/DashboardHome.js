import React from 'react';
import '../Dashboard.css';
import DashHome from '../DashComponents/DashHome';
import Sidebar from '../DashComponents/Sidebar';
import DashHeader from '../DashComponents/DashHeader';

function DashboardHome() {
  return (
    <div className="dashboard-app">
      
      <div className="app-container">
        <Sidebar />
        <div className='main-content'>
          <DashHeader />
          <main className="main">
            
            <DashHome />
          </main>
        </div>
      </div>
    </div>
  );
}

export default DashboardHome;