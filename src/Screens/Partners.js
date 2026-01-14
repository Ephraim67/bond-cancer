import React from 'react'
import Part from "../Stylingfiles/Part.css"
import Header from '../Components/Header'
import help from "../Assets/help.png"
import part1 from "../Assets/part1.jpg"
import part2 from "../Assets/part2.jpg"
import part3 from "../Assets/part3.jpg"
import Partnerbox from "../Components/Partnerbox"
import PartnerCarousel from '../Components/PartnerCarousel'
import Footer from '../Components/Footer'
import AboutList from '../Components/AboutList'
import ChatWidget from '../Components/ChatWidget'
const Partners = () => {
  return (
    <div>
        <Header />
        <AboutList />
        <ChatWidget />

     <div className="partner-container">
      <div className="help-image">
      <img src={help} alt="partners" />
      </div>

      <div className="partner-content">
        <h1>
          A Partnership Built on Trust, <br /> Expertise, and Compassion
        </h1>
        <p>
          Our partners help us bring hope, equity, and culturally sensitive support to BAME cancer patients worldwide.
        </p>
        <div className="partner-buttons">
          <button className="btn learn-more">Read about our partnership</button>
          <button className="btn start-fundraising">Become a Partner</button>
        </div>
      </div>
    </div>

  <div className="partnership-section">

      {/* LEFT SIDE CARDS */}
      
        <div className='part-flex-one'>

        <div className="partnership-card">

          <div class="party"><img src={part1} alt="Support Networks" /></div>
          <div className="partnership-content">
            <h3>Expanding Support Networks</h3>
            <p>
              We connect BAME cancer patients with Virtual Buddy Volunteers and
              community partners to ensure no one faces cancer alone. By
              building strong support systems, we create spaces of comfort,
              understanding, and shared strength.
            </p>
          </div>
        </div>
         <div className="partnership-content">
        <h2>WHY PARTNERSHIPS MATTER</h2>
        <p>
          BondedThruCancer works hand-in-hand with healthcare providers,
          community organizations, and advocacy groups to break down barriers in
          cancer care. Together, we amplify our reach, resources, and impact.
        </p>
      </div>
      </div>
        <div className='part-flex-two'>

     <div className="partnership-card up">
          <div className='party'><img src={part2} alt="Research Awareness" /></div>
          <div className="partnership-content">
            <h3>Driving Research & Awareness</h3>
            <p>
              Through partnerships with healthcare providers, researchers, and
              advocacy groups, we amplify the voices of underrepresented
              communities. Together, we advance studies, share vital knowledge,
              and raise awareness about the unique challenges faced by BAME
              cancer patients.
            </p>
          </div>
        </div> 
        <div className="partnership-card up">
          <div className='party'><img src={part3} alt="Inclusive Care" /></div  >
          <div className="partnership-content">
            <h3>Making Cancer Care More Inclusive</h3>
            <p>
              We work to break down cultural, language, and faith-based barriers
              in cancer support. By offering tailored resources, translation
              tools, and inclusive initiatives, we ensure every patient receives
              care that respects their identity and needs.
            </p>
          </div>
        </div> 
       
      </div>
      

       

        

      </div>

      <Partnerbox />
         <div className="slidem">
        <div className="slidem-header">
        <h2>OUR PARTNERS</h2>
        <p>
          We can continue to give support to millions of people living with cancer thanks to the people and organisations 
          that support us. Find out more about our partners and the amazing things they do.
        </p>
      </div>
      </div>

      <PartnerCarousel />
      <Footer />
     

    </div>


            


        


    
  )
}

export default Partners