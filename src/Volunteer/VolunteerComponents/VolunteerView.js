import styles from '../MatchView.module.css';
import MatchCard from './MatchCard';
import DoctorCarousel from './DoctorCarousel';

export default function MatchView() {
  return (
    <div className={styles.container}>
     
      <MatchCard />

     
      <DoctorCarousel />
    </div>
  );
}
