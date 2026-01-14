import React from 'react';
import AdminHeader from '../AdminComponents/AdminHeader';
import AdminSidebar from '../AdminComponents/AdminSidebar';
import NewReport from '../AdminComponents/NewReport';


function GenerateReport() {
  return (
    <div className="dashboard-app">
      
      <div className="app-container">
        <AdminSidebar />
        <div className='main-content'>
          <AdminHeader />
          <main className="main">
            <NewReport />
            
          </main>
        </div>
      </div>
    </div>
  );
}

export default GenerateReport;