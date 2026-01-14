import React from 'react';
import AdminHeader from '../AdminComponents/AdminHeader';
import AdminSidebar from '../AdminComponents/AdminSidebar';
import Adhome from '../AdminComponents/AdHome';


function AdminHome() {
  return (
    <div className="dashboard-app">
      
      <div className="app-container">
        <AdminSidebar />
        <div className='main-content'>
          <AdminHeader />
          <main className="main">
            <Adhome />
            
          </main>
        </div>
      </div>
    </div>
  );
}

export default AdminHome;