import React from 'react';
import AdminHeader from '../AdminComponents/AdminHeader';
import AdminSidebar from '../AdminComponents/AdminSidebar';
import Report from '../AdminComponents/Report';


function AdminReport() {
  return (
    <div className="dashboard-app">
      
      <div className="app-container">
        <AdminSidebar />
        <div className='main-content'>
          <AdminHeader />
          <main className="main">
            <Report />
            
          </main>
        </div>
      </div>
    </div>
  );
}

export default AdminReport;