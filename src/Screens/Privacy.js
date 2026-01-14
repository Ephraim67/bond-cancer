import React from 'react'
import Header from '../Components/Header'
import PrivacyPolicy from "../Stylingfiles/PrivacyPolicy.css"
import banner1 from "../Assets/banner1.jpg"
import Accordion from "../Components/Accordion"
import Recentques from '../Components/Recentques'
import ChatWidget from '../Components/ChatWidget'
import Footer from '../Components/Footer'
import AboutList from '../Components/AboutList'
const Privacy = () => {
  return (
    <div className='rowy'>
      <Header />
      <ChatWidget />
      <AboutList />
    
        <div className='overlay'>
        <div className='hero-slide-privacy'>
            <h1>Our Commitment to Your Privacy</h1>
            <p>Learn how we safeguard your data and uphold the highest<br /> standards of security and transparency</p>
    </div>
    </div>
    <div className='privy'>
      <h4>On this page</h4>
      <ul className='privy-questions'>
        <li><a href="/">Overview</a></li>
        <li><a href="/">Informations We Collect</a></li>
        <li><a href="/">How we Use Your Informations</a></li>
        <li><a href="/">How We Protect Your Informations</a></li>
        <li><a href="/">Your Rights</a></li>
        <li><a href="/">Lawful Basis For Processing</a></li>
        <li><a href="/">Sharing of Information</a></li>
        <li><a href="/">Data Security</a></li>
        <li><a href="/">International Transfer</a></li>
        <li><a href="/">Data Retention</a></li>
      </ul>
    </div>
    <div className='overview-all'>
    <div className='overview'>
      <h2>Overview</h2>
      <p>This Privacy Policy sets out how and why we, Macmillan Cancer Support, and our subsidiaries obtain, use and protect your personal information. We may undertake additional processing which is subject to separate Privacy 
Policies and we will draw them to your attention where this is the case.

      This Privacy Policy applies to our supporters, our customers, persons we support, as well as to the general public visitors to our premises if you are an employee, or a potential or past employee, please contact us for a copy of
 
 oour Employee Privacy Policy.

      For information about the rights you may have in relation to your personal data. If you would like to exercise any of your rights, please <span className='contact'><a href="#">contact us</a></span></p>
    </div>
    </div>
    <Accordion />
    <Recentques />
    <Footer />
    </div>
    
  )
}

export default Privacy
