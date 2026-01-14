import React from 'react';
import AdminHeader from '../AdminComponents/AdminHeader';
import AdminSidebar from '../AdminComponents/AdminSidebar';
import TotalMatches from '../AdminComponents/TotalMatches';


function TotalMatch() {
  return (
    <div className="dashboard-app">
      
      <div className="app-container">
        <AdminSidebar />
        <div className='main-content'>
          <AdminHeader />
          <main className="main">
            <TotalMatches />
            
          </main>
        </div>
      </div>
    </div>
  );
}

export default TotalMatch;