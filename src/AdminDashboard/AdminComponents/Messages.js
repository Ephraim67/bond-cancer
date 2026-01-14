import React, { useState } from 'react';
import { Link } from "react-router-dom";
import styles from '../TotalPatients.module.css';
import { FaPlus, FaFileMedicalAlt, FaUserInjured, FaProcedures, FaWalking } from "react-icons/fa";
import { BiExport, BiChevronDown, BiSearch } from "react-icons/bi";
import { BsThreeDotsVertical } from "react-icons/bs";
import MessagingInterface from './MessagingInterface';

export default function Messages() {

  return (
    <div className={styles.container}>
      
      {/* --- HEADER SECTION --- */}
      <div className={styles.headerRow}>
        <div className={styles.headerText}>
          <h2>Chat Management</h2>
          <p>Monitor conversations, manage user interactions, and ensure respectful communication across the platform.</p>
        </div>
        <div className={styles.headerActions}>
            <Link>
          <button className={styles.btnPrimary}>
          Clear Old Chat
          </button>
          </Link> 
           <Link to="/addpatientprofile">
          <button className={styles.btnOutline}>
            Export Chat <BiChevronDown />
          </button>
          </Link>
        </div>
      </div>

      {/* --- STATS CARDS --- */}
      <div className={styles.statsGrid}>
        <StatCard title="Total Chat" count="378" icon={<FaFileMedicalAlt />} />
        <StatCard title="Active Chat" count="400" icon={<FaUserInjured />} />
        <StatCard title="Flagged Chat" count="209" icon={<FaProcedures />} />
        <StatCard title="Archived Chat" count="59" icon={<FaWalking />} />
      </div>


      <MessagingInterface/>

     
    </div>
  );
}

// Simple Sub-component for the top cards
const StatCard = ({ title, count, icon, isActive, onClick }) => (
  <div 
    className={`${styles.statCard} ${isActive ? styles.statCardActive : ''}`} 
    onClick={onClick}
  >
    <div className={styles.iconWrapper}>{icon}</div>
    <p className={styles.cardTitle}>{title}</p>
    <h3 className={styles.cardCount}>{count}</h3>
  </div>
);