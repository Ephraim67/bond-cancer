// components/ResourcesSection/ResourcesSection.js
import React from 'react';
import '../Dashboard.css';
import group from '../../Assets/Group 8.png'
import { TbMessageChatbot } from "react-icons/tb";
import { BsHearts } from "react-icons/bs";
import { BsHeadset } from "react-icons/bs";
import { RxArrowTopRight } from "react-icons/rx";


const ResourcesSection = () => {
  const resources = [
    {
      icon: <TbMessageChatbot />,
      title: 'Initial Consultation',
      description: 'Through the first meeting',
      color: '#4A90E2'
    },
    {
      icon: <BsHearts />,
      title: 'Personalized Care',
      description: 'Get tailored attention',
      color: '#4A90E2'
    },
    {
      icon: <BsHeadset />,
      title: 'Support Services',
      description: 'We are available 24/7',
      color: '#4A90E2'
    }
  ];

  return (
    <div className="resources-section">
      <h2>Resources for You</h2>
      
      <div className="resources-content">
          <div className="doctor-patient-illustration">
            <img src={group} alt='img'/>
          </div>
        
        <div className="resources-list">
          {resources.map((resource, index) => (
            <div key={index} className="resource-item">
              <div className="resource-icon" 
              // style={{backgroundColor: `${resource.color}20`}}
              >
                {resource.icon}
              </div>
              <div className="resource-content-item">
                <h3>{resource.title}</h3>
                <p>{resource.description}</p>
              </div>
              <div className="resource-arrow"><RxArrowTopRight /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResourcesSection;