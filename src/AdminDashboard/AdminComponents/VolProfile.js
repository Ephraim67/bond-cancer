import React from 'react';
import styles from '../PatientProfile.module.css';
import { FiEdit2 } from "react-icons/fi";
import { BiChevronDown } from "react-icons/bi";

export default function VolProfile() {
  // In a real app, this data would come from props or an API call based on the patient's ID.
  const patient = {
    name: "Maria Lopez",
    id: "P-0127",
    age: "29yrs",
    gender: "Female",
    contact: "09057858764",
    email: "lopezmaria222@gmail.com",
    address: "No.11, Luiz Vulton, United States",
    role: "Care Giver",
    dateAdded: "04/11/2025",
    lastUpdated: "12/11/2025",
    assignedPatient: "Mr James Smith",
    status: "Active",
    skill: "Brain Cancer Doctor",
    faith: "Christian",
    language: "English",
    // Placeholder image - replace with real image source
    image: "https://i.pravatar.cc/150?img=1" 
  };

  return (
    <div className={styles.container}>
      
      {/* --- HEADER SECTION (Image & Edit Button) --- */}
      <div className={styles.header}>
        <div className={styles.profileImageWrapper}>
          <img src={patient.image} alt={patient.name} className={styles.profileImage} />
        </div>
        <button className={styles.editButton}>
          <FiEdit2 /> Edit
        </button>
      </div>

      <div className={styles.emailTag}>
        {patient.email}
      </div>

      {/* --- PROFILE DETAILS LIST --- */}
      <div className={styles.detailsList}>
        <DetailRow label="Name" value={patient.name} />
        <DetailRow label="ID" value={patient.id} />
        <DetailRow label="Age" value={patient.age} />
        <DetailRow label="Gender" value={patient.gender} />
        <DetailRow label="Contact" value={patient.contact} />
        <DetailRow label="Address" value={patient.address} />
        <DetailRow label="Role" value={patient.role} />
        <DetailRow label="Date Added" value={patient.dateAdded} />
        <DetailRow label="Last Updated" value={patient.lastUpdated} />
        <DetailRow label="Asigned Patient" value={patient.assignedPatient} />
        <DetailRow label="Status" value={patient.status} valueClass={styles.activeStatus} />
        
        {/* Documents Row (Special Case with Dropdown) */}
        <div className={styles.detailRow}>
          <span className={styles.label}>Documents</span>
          <div className={styles.dotsLeader}></div>
          <span className={styles.valueDropdown}>
            Certifications <BiChevronDown />
          </span>
        </div>
        <DetailRow label="Skill" value={patient.skill} />
        <DetailRow label="Faith" value={patient.faith} />
        <DetailRow label="Language" value={patient.language} />
      </div>
    </div>
  );
}

// --- Helper Component for each row ---
const DetailRow = ({ label, value, valueClass = '' }) => (
  <div className={styles.detailRow}>
    <span className={styles.label}>{label}</span>
    <div className={styles.dotsLeader}></div>
    <span className={`${styles.value} ${valueClass}`}>{value}</span>
  </div>
);