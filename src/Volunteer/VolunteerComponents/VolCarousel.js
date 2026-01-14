import styles from '../Volunteer.module.css';
import VolDoctorsCard from '../VolunteerComponents/VolDoctorsCard';

import mercy from "../../Assets/mercy.jpg";
import jones from "../../Assets/jones.jpg";
import adam from "../../Assets/adam.jpg";
import harry from "../../Assets/harry.jpg";

const doctors = [
  { name: 'Dr Mercy Allen', specialty: 'Oncologist', status: 'Available Now', image: mercy, religion: 'christian', language: 'English' },
  { name: 'Dr Jones Lee', specialty: 'Radiation Therapist', status: 'Available Now', image: jones, religion: 'christian', language: 'English' },
  { name: 'Dr Harry Jo', specialty: 'Palliative Care Specialist', status: 'Unknown', image: harry, religion: 'christian', language: 'English' },
  { name: 'Dr Harry Jo', specialty: 'Palliative Care Specialist', status: 'Unknown', image: adam, religion: 'christian', language: 'English' },
  { name: 'Dr Harry Jo', specialty: 'Palliative Care Specialist', status: 'Offline', image: harry, religion: 'christian', language: 'English' },
  { name: 'Dr George A', specialty: 'Oncologist', status: 'Online', image: adam, religion: 'christian', language: 'English' },

];

export default function DoctorCarousel() {
  return (
    <div className={styles.carousel}>
     
      {doctors.map((doc, index) => (
        <VolDoctorsCard key={index} {...doc} />
      ))}
    </div>
  );
}
