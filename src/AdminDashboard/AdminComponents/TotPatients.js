import React, { useState } from 'react';
import { Link } from "react-router-dom";
import styles from '../TotalPatients.module.css';
import { FaPlus, FaFileMedicalAlt, FaUserInjured, FaProcedures, FaWalking } from "react-icons/fa";
import { BiExport, BiChevronDown, BiSearch } from "react-icons/bi";
import { BsThreeDotsVertical } from "react-icons/bs";

export default function TotalPatients() {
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
  const patients = [
    { id: "P-0127", name: "Maria Lopez", diagnosis: "Brain Cancer", doctor: "Dr John Smith", status: "Active", date: "Sep 10, 2025", lastUpdated: "Oct 9, 2025" },
    { id: "P-0128", name: "John Doe", diagnosis: "Leukemia", doctor: "Dr Sarah Connor", status: "Recovered", date: "Sep 10, 2025", lastUpdated: "Oct 9, 2025" },
    { id: "P-0129", name: "Sam Smith", diagnosis: "Brain Cancer", doctor: "Dr John Smith", status: "Pending", date: "Jan 7, 2025", lastUpdated: "Oct 9, 2025" },
    { id: "P-0130", name: "Alice Brown", diagnosis: "Brain Cancer", doctor: "Dr John Smith", status: "Pending", date: "March 4, 2025", lastUpdated: "Oct 9, 2025" },
    { id: "P-0131", name: "Robert White", diagnosis: "Brain Cancer", doctor: "Dr John Smith", status: "Recovered", date: "Oct 9, 2025", lastUpdated: "Oct 9, 2025" },
    { id: "P-0132", name: "Emily Clark", diagnosis: "Brain Cancer", doctor: "Dr John Smith", status: "Pending", date: "Oct 9, 2025", lastUpdated: "Oct 9, 2025" },
    { id: "P-0133", name: "David Hall", diagnosis: "Brain Cancer", doctor: "Dr John Smith", status: "Active", date: "Oct 9, 2025", lastUpdated: "Oct 9, 2025" },
  ];

  return (
    <div className={styles.container}>
      
      {/* --- HEADER SECTION --- */}
      <div className={styles.headerRow}>
        <div className={styles.headerText}>
          <h2>Patients Management</h2>
          <p>Gain a complete view of patient profiles, treatment progress, and engagement history.</p>
        </div>
        <div className={styles.headerActions}>
               <Link to="/addnewpatient">
          <button className={styles.btnPrimary}>
          <FaPlus /> Add New Patient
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
        <StatCard title="Total Patients" count="378" icon={<FaFileMedicalAlt />} />
        <StatCard title="Active Cases" count="400" icon={<FaUserInjured />} />
        <StatCard title="Critical Cases" count="209" icon={<FaProcedures />} />
        <StatCard title="Recovered Patients" count="59" icon={<FaWalking />} />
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
              <th className={styles.checkboxCol}><input type="checkbox" /></th>
              <th>Patient Name</th>
              <th>Patient ID</th>
              <th>Diagnosis</th>
              <th>Assigned Doctor</th>
              <th>Status</th>
              <th>Date Added</th>
              <th>Last Updated</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient) => (
              <tr key={patient.id}>
                <td className={styles.checkboxCol}><input type="checkbox" /></td>
                <td className={styles.boldText}>{patient.name}</td>
                <td className={styles.orangeText}>{patient.id}</td>
                <td>{patient.diagnosis}</td>
                <td>{patient.doctor}</td>
                <td>
                  <span className={`${styles.statusBadge} ${styles[patient.status.toLowerCase()]}`}>
                    {patient.status}
                  </span>
                </td>
                <td>{patient.date}</td>
                <td>{patient.lastUpdated}</td>
                <td className={styles.actionCell}>
                  <BsThreeDotsVertical 
                    className={styles.actionIcon} 
                    onClick={() => toggleRowMenu(patient.id)}
                  />
                  {openMenuRowId === patient.id && (
                  <div className={styles.actionPopup}>
      
      {/* 1. Approve Link */}
      <Link to={`/approve-patient/${patient.id}`} className={styles.menuLink}>
        <div>Approve</div>
      </Link>

      {/* 2. Suspend Link */}
      <Link to={`/suspend-patient/${patient.id}`} className={styles.menuLink}>
        <div>Suspend</div>
      </Link>

      {/* 3. View Profile Link */}
      <Link to={`/patientprofile/${patient.id}`} className={styles.menuLink}>
        <div>View</div>
      </Link>

      {/* 4. Edit Link */}
      <Link to={`/edit-patient/${patient.id}`} className={styles.menuLink}>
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