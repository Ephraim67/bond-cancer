import React from 'react'
import Sidebar from '../DashComponents/Sidebar';
import DashHeader from '../DashComponents/DashHeader';
import '../Dashboard.css';
import ChatPage from '../DashComponents/ChatPage';

const DashChat = () => {
  return (
    <div className="dashboard-app">
          
          <div className="app-container">
            <Sidebar />
            <div className='main-content'>
              <DashHeader />
              <main className="main">
                <ChatPage/>
              </main>
            </div>
          </div>
        </div>
  )
}

export default DashChat