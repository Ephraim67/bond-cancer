import React from 'react'
import SubHeader from '../Components/SubHeader'
import Header from '../Components/Header'
import img from '../Assets/abt.png'
import Story from '../Components/Story'
import Latest from '../Components/Latest'
import Spotlight from '../Components/Spotlight'
import Platform from '../Components/Platform'
import Why from '../Components/Why'
import Footer from "../Components/Footer"
import AboutList from '../Components/AboutList'
import ChatWidget from '../Components/ChatWidget'


const About = () => {
  return (
    <div>
        <SubHeader/>
        <Header/>
        <ChatWidget/>
        <AboutList/>

        <div className='abt-img'>
            <img src={img} alt='aboutus'/>
            <h4>Building Bridges of Support for Every Cancer Journey”</h4>
            <p>We connect BAME cancer patients with compassionate Virtual Buddy Volunteers who share their language, faith, and lived experiences — ensuring that no one has to face cancer in isolation. Through partnerships, resources, and accessible technology, we are creating a community where empathy and understanding thrive</p>
        </div>

        <Story/>
        <Latest/>
        <Spotlight/>
        <Platform/>
        <Why/>
        <Footer/>

    </div>
  )
}

export default About