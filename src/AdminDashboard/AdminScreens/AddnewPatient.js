import React from 'react';
import AdminHeader from '../AdminComponents/AdminHeader';
import AdminSidebar from '../AdminComponents/AdminSidebar';
import Adhome from '../AdminComponents/AdHome';
import NewPatient from "../AdminComponents/NewPatient"


function AddnewPatient() {
  return (
    <div className="dashboard-app">
      
      <div className="app-container">
        <AdminSidebar />
        <div className='main-content'>
          <AdminHeader />
          <main className="main">
            <NewPatient />
            
          </main>
        </div>
      </div>
    </div>
  );
}

export default AddnewPatient;