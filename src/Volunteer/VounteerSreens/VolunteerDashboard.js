import React from 'react';
import VolunteerSidebar from '../VolunteerComponents/VolunteerSidebar';
import VolunteerHeader from '../VolunteerComponents/VoluteerHeader';
import VolunteerHome from '../VolunteerComponents/VolunteerHome';

function VolunteerDashboard() {
  return (
    <div className="dashboard-app">
      
      <div className="app-container">
        <VolunteerSidebar />
        <div className='main-content'>
          <VolunteerHeader />
          <main className="main">
            
            <VolunteerHome/>
            
          </main>
        </div>
      </div>
    </div>
  );
}

export default VolunteerDashboard;