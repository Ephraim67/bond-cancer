import React from 'react'
import img from '../Assets/news.png'


const Spotlight = () => {
  return (
    <div className='story spot'
       >
         <h3>STORY SPOTLIGHT</h3>
         <p>Each month we highlight three of our top stories of  BondedThruCancer programs & services that make an impact in the communities where they work and live. </p>
   
         <div className='latest-cards'>
          
   
           <div className='latest-card'>
               <img src={img} alt=''/>
               <div className='l-txt'>
                   <div className='latest-date'>
                       <button>Story</button>
                       <p>14 May,2025</p>
                   </div>
                   <h3>Patient Stories & Survivor Spotlights</h3>
                   <p>Read inspiring stories from those who have faced cancer with courage and resilience. Learn from their journeys, celebrate survivorship, and discover the human side of the fight against cancer</p>
               </div>
           </div>
   
   
           <div className='latest-card'>
               <img src={img} alt=''/>
               <div className='l-txt'>
                   <div className='latest-date'>
                       <button>Story</button>
                       <p>14 May,2025</p>
                   </div>
                   <h3>Patient Stories & Survivor Spotlights</h3>
                   <p>Read inspiring stories from those who have faced cancer with courage and resilience. Learn from their journeys, celebrate survivorship, and discover the human side of the fight against cancer</p>
               </div>
           </div>
   
   
           <div className='latest-card'>
               <img src={img} alt=''/>
               <div className='l-txt'>
                   <div className='latest-date'>
                       <button>Story</button>
                       <p>14 May,2025</p>
                   </div>
                   <h3>Patient Stories & Survivor Spotlights</h3>
                   <p>Read inspiring stories from those who have faced cancer with courage and resilience. Learn from their journeys, celebrate survivorship, and discover the human side of the fight against cancer</p>
               </div>
           </div>
         </div>
   
   
         <div className='see'>
           <button>Nominate Story</button>
         </div>
   
       </div>
  )
}

export default Spotlight
