import React from 'react'
import VolunteerSidebar from '../VolunteerComponents/VolunteerSidebar';
import VolunteerHeader from '../VolunteerComponents/VoluteerHeader';
import ChatPage from '../VolunteerComponents/ChatPage';

const VolunteerChat = () => {
  return (
    <div className="dashboard-app">
          
          <div className="app-container">
            <VolunteerSidebar />
            <div className='main-content'>
              <VolunteerHeader />
              <main className="main">
                <ChatPage/>
              </main>
            </div>
          </div>
        </div>
  )
}

export default VolunteerChat