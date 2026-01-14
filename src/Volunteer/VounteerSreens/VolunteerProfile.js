import React from 'react';
import VolunteerSidebar from '../VolunteerComponents/VolunteerSidebar';
import VolunteerHeader from '../VolunteerComponents/VoluteerHeader';
import styles from "../Volunteer.module.css"
import VolProfile from "../VolunteerComponents/VolProfile"

function VolunteerProfile() {
  return (
    <div className="dashboard-app">
      
      <div className="app-container">
        <VolunteerSidebar />
        <div className='main-content'>
          <VolunteerHeader />
          <main className="main">
            <VolProfile />
            
            
          </main>
        </div>
      </div>
    </div>
  );
}

export default VolunteerProfile;