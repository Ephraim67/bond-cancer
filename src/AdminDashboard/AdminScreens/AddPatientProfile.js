import React from 'react';
import AdminHeader from '../AdminComponents/AdminHeader';
import AdminSidebar from '../AdminComponents/AdminSidebar';
import PatientProfile from '../AdminComponents/PatientProfile';


function AddPatientProfile() {
  return (
    <div className="dashboard-app">
      
      <div className="app-container">
        <AdminSidebar />
        <div className='main-content'>
          <AdminHeader />
          <main className="main">
            <PatientProfile />
            
          </main>
        </div>
      </div>
    </div>
  );
}

export default AddPatientProfile;