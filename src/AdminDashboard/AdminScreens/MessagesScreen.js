import React from 'react';
import AdminHeader from '../AdminComponents/AdminHeader';
import AdminSidebar from '../AdminComponents/AdminSidebar';
import Messages from '../AdminComponents/Messages';

function MessagesScreen() {
  return (
    <div className="dashboard-app">
      
      <div className="app-container">
        <AdminSidebar />
        <div className='main-content'>
          <AdminHeader />
          <main className="main">
            <Messages />
            
          </main>
        </div>
      </div>
    </div>
  );
}

export default MessagesScreen;