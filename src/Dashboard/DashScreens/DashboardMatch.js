import React from 'react'
import '../Dashboard.css';
import DashHome from '../DashComponents/DashHome';
import Sidebar from '../DashComponents/Sidebar';
import DashHeader from '../DashComponents/DashHeader';
import DashProfile from '../DashComponents/DashProfile';
import MatchView from '../DashComponents/MatchView';

const DashboardProfile = () => {
  return (
    <div className="dashboard-app">
      
      <div className="app-container">
        <Sidebar />
        <div className='main-content'>
          <DashHeader />
          <main className="main">
            
            <MatchView />  
          </main>
        </div>
      </div>
    </div>
  )
}

export default DashboardProfile