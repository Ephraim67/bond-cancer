import styles from '../Volunteer.module.css';
import React from 'react';
import { FaCircle } from "react-icons/fa";
// import doctor from "../../Assets/doctor.jpg";
import { FaRegClock } from "react-icons/fa";
// import flag from "../../Assets/flag.png"
import { FaCross } from "react-icons/fa";
import girl from "../../Assets/girl.jpg"
import girlie from "../../Assets/girlie.jpg";
import boy from "../../Assets/boy.jpg";

import { IoIosArrowDown } from "react-icons/io";


export default function VolunteerCard() {
  return (
    <div>
    <div className={styles.card}>
       <h2 className={styles.title}>My Patients</h2>
     <div className={styles.innercard}>  
      <div className={styles.avatar}><img src={girl} alt="Dr. Smith Jay" /></div>
      <div className={styles.info}>
        <div className={styles.available}>
        <h3>Dr Smith Jay</h3>
        <h4>Available</h4>
        </div>
        <p className={styles.aman}>Brain Cancer Patient </p>
        <div className={styles.slanty}>
          <p>🇺🇸 English | </p>
        <p> <FaCross /> Christian | Age : 25 yrs</p>
        </div >
        <div className={styles.boxy}>
            <div className={styles.boxytwo}> <h3>Time</h3><p className={styles.atlanta}><FaCircle className={styles.circle}/>Pending<IoIosArrowDown /></p></div>
        <div className={styles.boxyone}><h3>Status PrivateUpdate</h3><p className={styles.atlantas}><FaRegClock />Scheduled for: 2:00 PM <IoIosArrowDown /></p></div>
       
        </div>
          <div className={styles.actions}>
        <button className={styles.accept}>Confirm Availability</button>
      </div>
      </div>
    
     </div>
    </div>
    <div className={styles.card}>
       {/* <h2 className={styles.title}>My Patients</h2> */}
     <div className={styles.innercard}>  
      <div className={styles.avatar}><img src={boy} alt="Dr. Smith Jay" /></div>
      <div className={styles.info}>
        <div className={styles.available}>
        <h3>Dr Smith Jay</h3>
        <h4>Available</h4>
        </div>
        <p className={styles.aman}>Brain Cancer Patient </p>
        <div className={styles.slanty}>
          <p>🇺🇸 English | </p>
        <p> <FaCross /> Christian | Age : 25 yrs</p>
        </div >
        <div className={styles.boxy}>
            <div className={styles.boxytwo}> <h3>Time</h3><p className={styles.atlanta}><FaCircle className={styles.circle}/>Pending<IoIosArrowDown /></p></div>
        <div className={styles.boxyone}><h3>Status PrivateUpdate</h3><p className={styles.atlantas}><FaRegClock />Scheduled for: 2:00 PM <IoIosArrowDown /></p></div>
       
        </div>
          <div className={styles.actions}>
        <button className={styles.accept}>Confirm Availability</button>
      </div>
      </div>
    
     </div>
    </div>
    <div className={styles.card}>
       {/* <h2 className={styles.title}>My Patients</h2> */}
     <div className={styles.innercard}>  
      <div className={styles.avatar}><img src={girlie} alt="Dr. Smith Jay" /></div>
      <div className={styles.info}>
        <div className={styles.available}>
        <h3>Dr Smith Jay</h3>
        <h4>Available</h4>
        </div>
        <p className={styles.aman}>Brain Cancer Patient </p>
        <div className={styles.slanty}>
          <p>🇺🇸 English | </p>
        <p> <FaCross /> Christian | Age : 25 yrs</p>
        </div >
        <div className={styles.boxy}>
            <div className={styles.boxytwo}> <h3>Time</h3><p className={styles.atlanta}><FaCircle className={styles.circle}/>Pending<IoIosArrowDown /></p></div>
        <div className={styles.boxyone}><h3>Status PrivateUpdate</h3><p className={styles.atlantas}><FaRegClock />Scheduled for: 2:00 PM <IoIosArrowDown /></p></div>
       
        </div>
          <div className={styles.actions}>
        <button className={styles.accept}>Confirm Availability</button>
      </div>
      </div>
    
     </div>
    </div>
    </div>
  );
}
