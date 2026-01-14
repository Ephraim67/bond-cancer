import React from 'react';
import '../Dashboard.css';
import ellipse from "../../Assets/Ellipse 31.png";
import { HiBadgeCheck } from "react-icons/hi";
import styles from "../Profile.module.css"
import { FaUser } from "react-icons/fa";

export default function Profile() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.avatar}><img src={ellipse} alt="Moni Roy"  /></div>
        <div className={styles.info}>
          <div className={styles.moni}><h2>Moni Roy</h2>
           <span className={styles.badge}><HiBadgeCheck /></span>
           </div>
          <p>roymoni@gmail.com</p>
          <h2>Patient</h2>
        </div>
        <button className={styles.saveBtn}>Save Changes</button>
      </div>

      <div className={styles.tabs}>
        <div className={styles.pers}>
        <button className={`${styles.tab} ${styles.active}`}> <FaUser /> Personal</button>
        <button className={styles.tab}>Documents</button>
        {/* <button className={styles.tab}>Accessibility</button> */}
        </div>
      </div>

      <form className={styles.form}>
        <div className={styles.row}>
          <label>First Name</label>
          <input type="text" value="Moni" />
        </div>
        <div className={styles.row}>
          <label>Last Name</label>
          <input type="text" value="Roy" />
        </div>
        <div className={styles.row}>
          <label>Surname</label>
          <input type="text" value="Smith" />
        </div>
        <div className={styles.row}>
          <label>Phone Number</label>
          <input type="text" value="234+7054736379" />
        </div>
        <div className={styles.row}>
          <label>Email Address</label>
          <input type="email" value="roymoni@gmail.com" />
        </div>
        <div className={styles.row}>
          <label>Password</label>
          <input type="password" value="************" />
        </div>
        <div className={styles.row}>
          <label>Gender</label>
          <input type="text" value="Male" />
        </div>
        <div className={styles.row}>
          <label>Language</label>
          <input type="text" value="English" />
        </div>
      <div className={styles.row}>
  <label>Faith</label>
  <select defaultValue="Christian">
    <option value="Christian">Christian</option>
    <option value="Muslim">Muslim</option>
  </select>
</div>

<div className={styles.row}>
  <label>Medical Preference</label>
  <select defaultValue="Brain Cancer">
    <option value="Brain Cancer">Brain Cancer</option>
    <option value="Breast Cancer">Breast Cancer</option>
    <option value="Lung Cancer">Lung Cancer</option>
    <option value="Prostate Cancer">Prostate Cancer</option>
    <option value="Skin Cancer">Skin Cancer</option>
  </select>
</div>

      </form>
    </div>
  );
}
