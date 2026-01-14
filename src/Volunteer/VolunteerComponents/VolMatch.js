import React from 'react'
import VolunteerCard from './VolunteerCard'
import Volcarousel from '../VolunteerComponents/VolCarousel'
import styles from "../Volunteer.module.css"


const VolMatch = () => {
  return (
    <div>
        <VolunteerCard />
        <div className={styles.caro}>
         <h3 className={styles.subtitle}>Connect with other volunteers</h3>  
        
        <Volcarousel /> 
        </div>
    </div>
  )
}

export default VolMatch