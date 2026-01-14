import styles from '../MatchView.module.css';
import MatchCard from './MatchCard';
import DoctorCarousel from './DoctorCarousel';

export default function MatchView() {
  return (
    <div className={styles.container}>
     
      <MatchCard />
     <div className={styles.caro} >
      <h3 className={styles.subtitle}>Meet Our Team of Volunteers</h3> 
      <DoctorCarousel />
      </div>
    </div>
  );
}
