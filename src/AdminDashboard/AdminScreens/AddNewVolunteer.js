import React from 'react';
import AdminHeader from '../AdminComponents/AdminHeader';
import AdminSidebar from '../AdminComponents/AdminSidebar';
import NewVolunteer from "../AdminComponents/NewVolunteer"


function AddNewVolunteer() {
  return (
    <div className="dashboard-app">
      
      <div className="app-container">
        <AdminSidebar />
        <div className='main-content'>
          <AdminHeader />
          <main className="main">
            <NewVolunteer />
            
          </main>
        </div>
      </div>
    </div>
  );
}

export default AddNewVolunteer;