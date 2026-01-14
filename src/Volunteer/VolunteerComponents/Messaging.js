// components/Messaging/Messaging.js
import React, { useState } from 'react';
import { LuPencilLine } from "react-icons/lu";
import ellipse from "../../Assets/Ellipse 31.png";
import { IoFilter } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import clip from '../../Assets/Clip path group.png'


const Messaging = () => {
  const [activeTab, setActiveTab] = useState('Other Patients');
  
  const volunteers = [
    {
      name: 'Dr George Mike',
      role: 'Cancer Research Scientist',
      language: 'English',
      religion: 'Christian',
      avatar: ellipse,
    },
    {
      name: 'Dr George Mike',
      role: 'Cancer Research Scientist', 
      language: 'English',
      religion: 'Christian',
      avatar: ellipse,
    },
    {
      name: 'Dr Mary Jakes',
      role: 'Cancer Research Scientist',
      language: 'English', 
      religion: 'Christian',
      avatar: ellipse,
    },
    {
      name: 'Dr Jenny Adams',
      role: 'Cancer Research Scientist',
      language: 'English',
      religion: 'Christian', 
      avatar:     ellipse,
    }
  ];

  return (
    <div className="messaging">
      <div className="messaging-header">
        <div className="messaging-title">
          <img src={ellipse} alt="Profile" className="messaging-avatar" />
          <span>Messaging</span>
        </div>
        <button className="edit-btn"><LuPencilLine /></button>
      </div>
      
      <div className="search-messages">
        <CiSearch className="search-i" />
        <input type="text" placeholder="Search Messages" />
        <button className="filter-btn"><IoFilter /></button>
      </div>
      
      <div className="messaging-tabs">
        <button 
          className={`tab ${activeTab === 'Other Patients' ? 'active' : ''}`}
          onClick={() => setActiveTab('Other Volunteers')}
        >
          Other Patients
        </button>
        <button 
          className={`tab ${activeTab === 'My Patients' ? 'active' : ''}`}
          onClick={() => setActiveTab('My Patients')}
        >
          My Patients
        </button>


        <button 
          className={`tab ${activeTab === 'Admin' ? 'active' : ''}`}
          onClick={() => setActiveTab('Admin')}
        >
          Admin
        </button>
      </div>
      
      <div className="volunteers-list">
        {volunteers.map((volunteer, index) => (
          <div key={index} className="volunteer-item">
            <img src={volunteer.avatar} alt={volunteer.name} className="volunteer-avatar" />
            <div className="volunteer-info">
              <h4>{volunteer.name}</h4>
              <p>{volunteer.role}</p>
              <div className="volunteer-tags">
                <span className="tag"><img src={clip} alt='img'/>  {volunteer.language}</span>
                <span className="tag">|</span>
                <span className="tag">✝ {volunteer.religion}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Messaging;