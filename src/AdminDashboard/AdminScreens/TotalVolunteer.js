import React from 'react';
import AdminHeader from '../AdminComponents/AdminHeader';
import AdminSidebar from '../AdminComponents/AdminSidebar';
import TotalVol from '../AdminComponents/TotalVol';


function TotalVolunteer() {
  return (
    <div className="dashboard-app">
      
      <div className="app-container">
        <AdminSidebar />
        <div className='main-content'>
          <AdminHeader />
          <main className="main">
            <TotalVol />
            
          </main>
        </div>
      </div>
    </div>
  );
}

export default TotalVolunteer;