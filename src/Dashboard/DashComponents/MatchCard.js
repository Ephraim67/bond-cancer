import styles from '../MatchView.module.css';
import React from 'react';
import doctor from "../../Assets/doctor.jpg";
import { FaRegClock } from "react-icons/fa";
import flag from "../../Assets/flag.png"
import { FaCross } from "react-icons/fa";
import clip from '../../Assets/Clip path group.png'


export default function MatchCard() {
  return (
    <div className={styles.card}>
       <h2 className={styles.title}>My Match</h2>
     <div className={styles.innercard}>  
      <div className={styles.avatar}><img src={doctor} alt="Dr. Smith Jay" /></div>
      <div className={styles.info}>
        <div className={styles.available}>
        <h3>Dr Smith Jay</h3>
        <h4>Available</h4>
        </div>
        <p className={styles.aman}>Oncologist </p>
        <div className={styles.slanty}>
          <p><img src={clip} alt='img'/>  English | </p>
        <p> <FaCross /> Christian | Age : 25 yrs</p>
        </div >
        <p className={styles.atlanta}><FaRegClock />Scheduled for: 2:00 PM</p>
          <div className={styles.actions}>
        <button className={styles.accept}>Accept Match</button>
        <button className={styles.rematch}>Request Rematch</button>
      </div>
      </div>
    
     </div>
    </div>
  );
}
