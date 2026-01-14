import React from 'react';
import AdminHeader from '../AdminComponents/AdminHeader';
import AdminSidebar from '../AdminComponents/AdminSidebar';
import TotPatients from "../AdminComponents/TotPatients"


function TotalPatients() {
  return (
    <div className="dashboard-app">
      
      <div className="app-container">
        <AdminSidebar />
        <div className='main-content'>
          <AdminHeader />
          <main className="main">
            <TotPatients />
            
          </main>
        </div>
      </div>
    </div>
  );
}

export default TotalPatients;