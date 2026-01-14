import React from 'react';
import AdminHeader from '../AdminComponents/AdminHeader';
import AdminSidebar from '../AdminComponents/AdminSidebar';
import ReportDashboard from '../AdminComponents/ReportDashboard';


function ReportGraph() {
  return (
    <div className="dashboard-app">
      
      <div className="app-container">
        <AdminSidebar />
        <div className='main-content'>
          <AdminHeader />
          <main className="main">
            <ReportDashboard />
            
          </main>
        </div>
      </div>
    </div>
  );
}

export default ReportGraph;