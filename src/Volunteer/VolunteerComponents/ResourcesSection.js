// components/ResourcesSection/ResourcesSection.js
import React from 'react';
import group from '../../Assets/Frame 2147225212.png'
import { LuMessageSquareWarning } from "react-icons/lu";
import { LuBookText } from "react-icons/lu";
import { IoMdInformationCircleOutline } from "react-icons/io";
import { RxArrowTopRight } from "react-icons/rx";


const ResourcesSection = () => {
  const resources = [
    {
      icon: <LuMessageSquareWarning />,
      title: 'Cancer Informations',
      description: 'Access all necessary informations',
      color: '#4A90E2'
    },
    {
      icon: <LuBookText />,
      title: 'Volunteer Handbooks',
      description: 'Get desired books',
      color: '#4A90E2'
    },
    {
      icon: <IoMdInformationCircleOutline />,
      title: 'Volunteer Stories',
      description: 'Be inspired by others stories',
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