import React from 'react'
import SubHeader from '../Components/SubHeader'
import Header from '../Components/Header'
import { Link } from 'react-router-dom'
import img1 from '../Assets/1.png'
import img2 from '../Assets/2.png'
import img3 from '../Assets/3.png'
import Outreach from '../Components/Outreach'
import Cancer from '../Components/Cancer'
import Star from "../Components/Star"
import Partners from "../Components/Partners"
import Faq from "../Components/Faq"
import Footer from "../Components/Footer"
import SearchSection from '../Components/SearchSection'
import ChatWidget from '../Components/ChatWidget'

const Home = () => {
  return (
    <div>
        <SubHeader/>
        <Header/>
        <ChatWidget/>
        <div className='hero'>
          <div className='hero-c'>
            <div className='hero-text'>
              <h4>Breaking barriers in language, culture, and care.</h4>
              <h3>Support for <span>BAME</span> Cancer Patients</h3>
              <p>Connecting patients with compassionate volunteers who share their language, faith, and experiences — <b>so no one has to face cancer alone.</b></p>
              
              <div>
                <Link to='/'><button>Join as a volunteer</button></Link>
                <Link to='/'><button className='pat'>Join as a patient</button></Link>
              </div>
            </div>
          </div>
        </div>

        <div className='steps'>
          <div className='steps-c'>
            <div>
              <img src={img1} alt='images'/>
              <h4>Signup</h4>
              <p>Join our community in just a few simple steps. Create your profile to access resources, events, and opportunities to make a difference.</p>
            </div>

            <div>
              <img src={img2} alt='images'/>
              <h4>Get matched</h4>
              <p>Find the right support, group, or opportunity tailored to your needs. Whether you’re a patient, caregiver, or volunteer, we’ll connect you with the best fit.</p>
            </div>

            <div className='conn'>
              <img src={img3} alt='images'/>
              <h4>Connect</h4>
              <p>Build meaningful relationships and strengthen your journey. Connect with others who share your experiences, goals, and commitment to the cause</p>
            </div>

          </div>
        </div>

        <Outreach/>
        <Cancer/>
        <Star />
        <Partners />
        <Faq />
        <Footer />

    </div>
  )
}

export default Home