import React, { useState } from 'react';
import { Link } from "react-router-dom";
import styles from '../TotalPatients.module.css';
import { FaPlus, FaFileMedicalAlt, FaUserInjured, FaProcedures, FaWalking } from "react-icons/fa";
import { BiExport, BiChevronDown, BiSearch } from "react-icons/bi";
import { BsThreeDotsVertical } from "react-icons/bs";
import ReportTableInterface from './ReportTableInterface';

export default function Report() {


  return (
    <div className={styles.container}>
      
      {/* --- HEADER SECTION --- */}
      <div className={styles.headerRow}>
        <div className={styles.headerText}>
          <h2>Report Management</h2>
          <p>Access, generate, and monitor all system reports for patients, volunteers, and activities.</p>
        </div>
        <div className={styles.headerActions}>
            <Link to="/new-report">
          <button className={styles.btnPrimary}>
          <FaPlus /> Generate New Report
          </button>
          </Link> 
           <Link to="/addpatientprofile">
          <button className={styles.btnOutline}>
            Export Report <BiChevronDown />
          </button>
          </Link>
        </div>
      </div>

      {/* --- STATS CARDS --- */}
      <div className={styles.statsGrid}>
        <StatCard title="All Reports" count="378" icon={<FaFileMedicalAlt />} />
        <StatCard title="Resolved Reports" count="400" icon={<FaUserInjured />} />
        <StatCard title="Pending Reports" count="209" icon={<FaProcedures />} />
        <StatCard title="Dismissed Reports" count="59" icon={<FaWalking />} />
      </div>

      <ReportTableInterface/>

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