import React from 'react';
import VolunteerSidebar from '../VolunteerComponents/VolunteerSidebar';
import VolunteerHeader from '../VolunteerComponents/VoluteerHeader';
import VolMatch from "../VolunteerComponents/VolMatch";

function VolunteerMatch() {
  return (
    <div className="dashboard-app">
      
      <div className="app-container">
        <VolunteerSidebar />
        <div className='main-content'>
          <VolunteerHeader />
          <main className="main">
            <VolMatch />
            
          
          </main>
        </div>
      </div>
    </div>
  );
}

export default VolunteerMatch;