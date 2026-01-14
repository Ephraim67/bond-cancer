import React from 'react'
import Header from '../Components/Header'
import AboutList from '../Components/AboutList'
import Footer from "../Components/Footer";
import ChatWidget from "../Components/ChatWidget";
import what from '../Assets/what.png'
import c1 from '../Assets/co1.png'
import c2 from '../Assets/co2.png'
import c3 from '../Assets/co3.png'
import c4 from '../Assets/co4.png'
import c5 from '../Assets/co5.png'
import c6 from '../Assets/co6.png'
import mid from '../Assets/mid.png'
import img1 from '../Assets/im3.png'
import img2 from '../Assets/im2.png'
import img3 from '../Assets/im1.png'

const WhatWeDo = () => {
  return (
    <div style={{background: '#FAF9F6'}}>
        <Header/>
        <AboutList/>
        <ChatWidget/>
         
          <div className="fundraiser-container">
            <div className="fundraiser-image">
            <img src={what} alt="Star of the Month" />
            </div>
      
            <div className="fundraiser-content">
              <h1>
                Transforming Cancer Care with Science and Compassion
              </h1>
              <p>
                Delivering personalized treatments and unwavering support for every patient’s journey.
              </p>
              <div className="fundraiser-buttons">
                <button className="btn learn-more">Get Started</button>
              </div>
            </div>
          </div>

          <div className='comprehensive-services'>
            <h5>OUR SERVICES</h5>
            <h2>COMPREHENSIVE ONCOLOGY SERVICES, REDEFINING PATIENT-CENTERED CARE</h2>

            <div className='comprehensive-services-flex'>
                <div className='comprehensive-service1'>

                    <div className='comprehensive-services-card'>
                        <img src={c1} alt='images' />
                        <div>
                            <h4>Prevention & Screening</h4>
                            <p>Early detection and proactive care to reduce risks and improve outcomes.</p>
                        </div>

                    </div>

                    <div className='comprehensive-services-card'>
                        <img src={c2} alt='images' />
                        <div>
                            <h4>Diagnosis & Testing</h4>
                            <p>Accurate, timely diagnostics that provide clarity and guide effective treatment.</p>
                        </div>

                    </div>

                    <div className='comprehensive-services-card'>
                        <img src={c3} alt='images' />
                        <div>
                            <h4>Personalized Treatment & Plans</h4>
                            <p>Tailored therapies designed around your unique needs, goals, and journey</p>
                        </div>

                    </div>

                </div>

                <div className='mid'>
                    <img src={mid} alt='images' />
                </div>


                <div className='comprehensive-service1'>

                    <div className='comprehensive-services-card'>
                        <img src={c4} alt='images' />
                        <div>
                            <h4>Fundraising & Donation</h4>
                            <p>Supporting innovation and patient care through the power of giving.</p>
                        </div>

                    </div>

                    <div className='comprehensive-services-card'>
                        <img src={c5} alt='images' />
                        <div>
                            <h4>Personalized Treatment & Plans</h4>
                            <p>Tailored therapies designed around your unique needs, goals, and journey</p>
                        </div>

                    </div>

                    <div className='comprehensive-services-card'>
                        <img src={c6} alt='images' />
                        <div>
                            <h4>Supportive Care & Survivorship</h4>
                            <p>Comprehensive support for healing, recovery, and life beyond treatment.</p>
                        </div>

                    </div>

                </div>

            </div>

          </div>

          <div className='our-mission'>
            <div className='our-mission-c'>
                <h5>OUR MISSION</h5>
                <h2>ADVANCING OUTCOMES, INSPIRING HOPE</h2>
                <p>There are almost 3.5 million people living with cancer in the U.S. That number is rising and by 2030 this figure will rise to 4 million.</p>
                <p>Our mission is to transform the cancer journey through compassionate, patient-centered care, advanced treatments, and groundbreaking research—empowering every individual with hope, dignity, and the best possible outcomes.</p>

                <div className='mission-video'>
                    <iframe
                    className='m-v'
                    height="315"
                    src="https://www.youtube.com/embed/yourVideoIdHere"
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    ></iframe>
                </div>
                
            </div>

          </div>


          <div style={{background: '#FAF9F6'}}>
                  <div className='why our-impact'>
                    <div className='why-top'>
                            <h5>OUR IMPACT</h5>
                            <h2>CHANGING THE FUTURE OF CANCER CARE</h2>
                            <p>Our impact is defined by improved outcomes, empowered patients, and lasting hope. </p>
                    </div>
          
                    <div className='why-flex'>
                        <div className='w-f1'>
                            <div>
                                <img src={img1} alt='images'/>
                                <h4>1,200 patients supported annually</h4>
                                <p>Our services reached and supported an estimated 1,200 million people affected by cancer</p>
                            </div>
            
                        </div>
            
                        <div className='w-f1'>
                            <div>
                                <img src={img2} alt='images'/>
                                <h4>8.9M Fundraised</h4>
                                <p>Our supporters and fundraisers raised an incredible £239.7 million.</p>
                            </div>
            
                        </div>
            
            
            
                        <div className='w-f1'>
                            <div>
                                <img src={img3} alt='images'/>
                                <h4>1,200 patients supported annually</h4>
                                <p>Our services reached and supported an estimated 1,200 million people affected by cancer</p>
                            </div>
            
                        </div>
            
            
            
                        
            
                    </div>
                  
                  </div>
              </div>
          
          <Footer />
    </div>
  )
}

export default WhatWeDo
