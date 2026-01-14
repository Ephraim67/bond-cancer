import React from 'react';
import AdminHeader from '../AdminComponents/AdminHeader';
import AdminSidebar from '../AdminComponents/AdminSidebar';
import Adhome from '../AdminComponents/AdHome';
import NewPatient from "../AdminComponents/NewPatient"
import NewMatch from '../AdminComponents/NewMatch';


function AddNewMatch() {
  return (
    <div className="dashboard-app">
      
      <div className="app-container">
        <AdminSidebar />
        <div className='main-content'>
          <AdminHeader />
          <main className="main">
            <NewMatch />
            
          </main>
        </div>
      </div>
    </div>
  );
}

export default AddNewMatch;