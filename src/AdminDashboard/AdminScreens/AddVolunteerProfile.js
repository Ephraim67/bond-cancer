import React from 'react';
import AdminHeader from '../AdminComponents/AdminHeader';
import AdminSidebar from '../AdminComponents/AdminSidebar';
import PatientProfile from '../AdminComponents/PatientProfile';
import VolProfile from '../AdminComponents/VolProfile';


function AddVolunteerProfile() {
  return (
    <div className="dashboard-app">
      
      <div className="app-container">
        <AdminSidebar />
        <div className='main-content'>
          <AdminHeader />
          <main className="main">
            <VolProfile />
            
          </main>
        </div>
      </div>
    </div>
  );
}

export default AddVolunteerProfile;