import React, { useState } from 'react';
import { Link } from "react-router-dom";
import styles from '../TotalPatients.module.css';
import { FaPlus, FaFileMedicalAlt, FaUserInjured, FaProcedures, FaWalking } from "react-icons/fa";
import { BiExport, BiChevronDown, BiSearch } from "react-icons/bi";
import { BsThreeDotsVertical } from "react-icons/bs";

export default function TotalMatches() {
  const [openMenuRowId, setOpenMenuRowId] = useState(null);
  const [filter, setFilter] = useState("Newly added");
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedCard, setSelectedCard] = useState("Total Patients");

  // Toggle the action menu for a specific row
  const toggleRowMenu = (id) => {
    if (openMenuRowId === id) {
      setOpenMenuRowId(null);
    } else {
      setOpenMenuRowId(id);
    }
  };

  // Mock Data based on your screenshot
  const Matches = [
    { id: "P-0127", name: "Maria Lopez", match: "Volunteer", doctor: "Dr John Smith", status: "Active", date: "Sep 10, 2025", lastUpdated: "Oct 9, 2025" },
    { id: "P-0128", name: "John Doe", match: "Doctor", doctor: "Dr Sarah Connor", status: "Recovered", date: "Sep 10, 2025", lastUpdated: "Oct 9, 2025" },
    { id: "P-0129", name: "Sam Smith", match: "Volunteer", doctor: "Dr John Smith", status: "Pending", date: "Jan 7, 2025", lastUpdated: "Oct 9, 2025" },
    { id: "P-0130", name: "Alice Brown", match: "Volunteer", doctor: "Dr John Smith", status: "Pending", date: "March 4, 2025", lastUpdated: "Oct 9, 2025" },
    { id: "P-0131", name: "Robert White", match: "Doctor", doctor: "Dr John Smith", status: "Recovered", date: "Oct 9, 2025", lastUpdated: "Oct 9, 2025" },
    { id: "P-0132", name: "Emily Clark", match: "Volunteer", doctor: "Dr John Smith", status: "Pending", date: "Oct 9, 2025", lastUpdated: "Oct 9, 2025" },
    { id: "P-0133", name: "David Hall", match: "Doctor", doctor: "Dr John Smith", status: "Active", date: "Oct 9, 2025", lastUpdated: "Oct 9, 2025" },
  ];

  return (
    <div className={styles.container}>
      
      {/* --- HEADER SECTION --- */}
      <div className={styles.headerRow}>
        <div className={styles.headerText}>
          <h2>Matching Management</h2>
          <p>Easily manage and monitor patient-volunteer assignments and ensure every patient receives the right support.</p>
        </div>
        <div className={styles.headerActions}>
            <Link to="/addnewmatch">
          <button className={styles.btnPrimary}>
          <FaPlus /> Add New Match
          </button>
          </Link> 
           <Link to="/addpatientprofile">
          <button className={styles.btnOutline}>
            Export List <BiChevronDown />
          </button>
          </Link>
        </div>
      </div>

      {/* --- STATS CARDS --- */}
      <div className={styles.statsGrid}>
        <StatCard title="Active Matches" count="378" icon={<FaFileMedicalAlt />} />
        <StatCard title="Completed Matches" count="400" icon={<FaUserInjured />} />
        <StatCard title="Pending Matches" count="209" icon={<FaProcedures />} />
        <StatCard title="Unmatched P/Volunteer" count="59" icon={<FaWalking />} />
      </div>

      {/* --- FILTER & TABLE SECTION --- */}
      <div className={styles.tableCard}>
        
        {/* Filter Row */}
        <div className={styles.filterRow}>
          <div className={styles.spacer}></div> {/* Pushes filter to right */}
          <div className={styles.filterBox}>
            <span>Filter by: </span>
            <span 
              className={styles.activeFilter} 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              
            >
              {filter} <BiChevronDown />
            </span>
            
            {isFilterOpen && (
              <div className={styles.dropdownMenu}>
                <div onClick={() => { setFilter("Newly added"); setIsFilterOpen(false); }}>Newly added</div>
                <div onClick={() => { setFilter("Status"); setIsFilterOpen(false); }}>Status</div>
                <div onClick={() => { setFilter("Diagnosis"); setIsFilterOpen(false); }}>Diagnosis</div>
              </div>
            )}
          </div>
        </div>

        {/* The Table */}
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.checkboxCol}></th>
              <th>Match ID</th>
              <th>Patient Name</th>
              <th>Volunteer/Doctor</th>
              <th>Match Type</th>
              <th>Status</th>
              <th>Created on</th>
              <th>Last Updated</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {Matches.map((match) => (
              <tr key={match.id}>
                <td className={styles.checkboxCol}><input type="checkbox" /></td>
                <td className={styles.orangeText}>{match.id}</td>
                <td className={styles.boldText}>{match.name}</td>
                <td>{match.doctor}</td>
                <td>{match.match}</td>
                <td>
                  <span className={`${styles.statusBadge} ${styles[match.status.toLowerCase()]}`}>
                    {match.status}
                  </span>
                </td>
                <td>{match.date}</td>
                <td>{match.lastUpdated}</td>
                <td className={styles.actionCell}>
                  <BsThreeDotsVertical 
                    className={styles.actionIcon} 
                    onClick={() => toggleRowMenu(match.id)}
                  />
                  {openMenuRowId === match.id && (
                  <div className={styles.actionPopup}>
      
      {/* 1. Approve Link */}
      <Link to={`/approve-patient/${match.id}`} className={styles.menuLink}>
        <div>Approve</div>
      </Link>

      {/* 2. Suspend Link */}
      <Link to={`/suspend-patient/${match.id}`} className={styles.menuLink}>
        <div>Suspend</div>
      </Link>

      {/* 3. View Profile Link */}
      <Link to={`/patientprofile/${match.id}`} className={styles.menuLink}>
        <div>View</div>
      </Link>

      {/* 4. Edit Link */}
      <Link to={`/edit-patient/${match.id}`} className={styles.menuLink}>
        <div>Edit</div>
      </Link>

      {/* 5. Delete (Usually a button, not a link) */}
      <div className={styles.deleteOption} onClick={() => alert("Delete logic here")}>
        Delete
      </div>

    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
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