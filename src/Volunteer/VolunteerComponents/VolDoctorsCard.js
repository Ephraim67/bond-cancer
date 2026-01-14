import styles from '../Volunteer.module.css';
import { FaCross } from "react-icons/fa";
import { AiOutlineMessage } from "react-icons/ai";

export default function DoctorCard({ name, specialty, status,language, image, religion }) {
  return (
     <div className={styles.cardy}>
      <div className={styles.avatary}><img src={image} alt={name} /></div>
      <div className={styles.namy}>
      <h4>{name}</h4>
       <p className={styles.staty}>{status}</p>
       </div>
      <span className={styles.blow}>{specialty}</span>
     <div className={styles.bigflex}>
      <p>🇺🇸 {language}</p>
      <span className={styles.grey}>|</span>
      <p><FaCross /> {religion}</p>
      </div>
      <div className={styles.bloomie}>
      <div className={styles.bloom}>
        <AiOutlineMessage className={styles.message} />
      <button className={styles.chaty}>Chat Buddy</button>
      </div>
      </div>
      </div>
    
    
    
  );
}
