import React from 'react';
import { useState } from 'react';
import Header from "../Components/Header"
import  "../Stylingfiles/Nominatestyles.css";
import { FaChevronRight } from "react-icons/fa";
import computer from "../Assets/computer.jpg";
import Upload from "../Components/Upload"
import { RiInformation2Line } from "react-icons/ri";
import { FiFacebook, FiTwitter, FiInstagram, FiYoutube, FiMail } from "react-icons/fi";
import Footer from "../Components/Footer"


const countries = [
  { code: "+234", flag: "🇳🇬", name: "Nigeria" },
  { code: "+233", flag: "🇬🇭", name: "Ghana" },
  { code: "+1", flag: "🇺🇸", name: "United States" },
  { code: "+44", flag: "🇬🇧", name: "UK" }
];

const Nominate = () => {
     const [countryCode, setCountryCode] = useState("+234");
  const [number, setNumber] = useState("");

  const selectedCountry = countries.find(
    (c) => c.code === countryCode
  );
  return (
    <div className='online'>
        <Header />
        <div className='ony'>
        <div className='mininav'>
            <ul className='newi'>
                <li><a href='#'>News</a></li>
                <li><a href='#'>Help</a></li>
            </ul>
        </div>
        <div className="linon">
                  <div className="navvy2">
                              <ul className="cold">
                           <li><a href="#"> <span className="coldgrey">Community </span></a></li>
                      
                           <li><a href="#"><FaChevronRight className="crumb-icon" />Cancer Community</a></li> 
                             </ul>
                      
                            {/* <button><a href=""><span className="onbutton">Nominate new Story</span></a></button> */}
                      
                            
                            
                          
                          </div>
                          </div>
                          <div className='nominate-title'>
                            <h1>NOMINATE A STORY</h1>
                            <p>We believe in the power of sharing experiences. Stories of courage, resilience, and compassion inspire others on their cancer journey and help build a stronger community. If you know someone whose journey deserves to be highlighted or if you’d like to share your own you can nominate a story here.</p>
                          </div>
                          </div>
                              <div className="form-wrapper">
      {/* LEFT SIDE — FORM */}
      <div className="form-container">
        {/* <h2 className="form-title">Get in touch</h2> */}

        <div className="form-flex">
          <div className="input-group">
            <label>Full Name of Nominee*</label>
            <input type="text" placeholder="Enter here" className='allinput' />
          </div>
          <div className="input-group">
            <label>Your Full Name(if nominating someone else)*</label>
            <input type="text" placeholder="Enter here" className='allinput' />
          </div>

          <div className="input-group">
            <label>Email *</label>
            <input type="email" placeholder="example@gmail.com" className='allinput' />
          </div>
         <div className="phone-wrapper">

      {/* Country Code + Flag */}
      <div className="country-box">
        <span className="flag">{selectedCountry.flag}</span>

        <select
          value={countryCode}
          onChange={(e) => setCountryCode(e.target.value)}
        >
          {countries.map((c) => (
            <option key={c.code} value={c.code}>
              {c.code}
            </option>
          ))}
        </select>
      </div>

      {/* Phone Number Input */}
      <input
        type="tel"
        name='phone'
        className="allinput"
        placeholder="Enter phone number"
        value={number}
        autoComplete="tel"
        onChange={(e) => setNumber(e.target.value)}
      />
    </div>
    <div className="input-group">
            <label>Relationship with Nominee</label>
            <input type="text" placeholder="Enter here" className='allinput' />
          </div>
    <div className="input-group">
            <label>Story Title</label>
            <input type="text" placeholder="Enter here" className='allinput' />
          </div>

          <div className="input-group full-width">
            <label>Message *</label>
            <textarea placeholder="Write your message here"></textarea>
          </div>
        </div>

       <div className="input-group full-width">
  <label></label>
  <Upload />
</div>


       

        <div className="checkbox-row">
          <input type="checkbox" />
          <p>I agree that my personal data will be used to contact me.</p>
        </div>

        <button className="submit-btn">Submit Story</button>
    
      </div>

      {/* RIGHT SIDE — IMAGE */}
      <div className="form-image">
        <img
          src={computer}
          alt="Contact illustration"
        />
      </div>
    </div>

          <footer className="footer">
            {/* Top Banner */}
            <div className="footer-top">
              <div className="footer-top-content">
                <span className="footer-top-icon"><RiInformation2Line /></span>
                <p>Together, no one faces cancer alone</p>
              </div>
              <button className="footer-connect-btn">Donate</button>
            </div>
      
            {/* Main Footer */}
            <div className="footer-main">
              <div className="border-line">
              <div className="footer-header">
                <div className="bdond">
                  <h3>BONDEDTHRUCANCER</h3>
                  <p>CANCER SUPPORT</p>
                </div>
      
                <div className="footer-contact">
                  <p>
                    <strong>Email Address:</strong>{" "}
                    <a href="mailto:bondedthrucancer@gmail.com">bondedthrucancer@gmail.com</a>
                  </p>
                  </div>
                  <div className="footer-social">
                    <p>Social Links:</p>
                    <div className="footer-icons">
                      <a href="#"><FiFacebook /></a>
                      <a href="#"><FiTwitter /></a>
                      <a href="#"><FiInstagram /></a>
                      <a href="#"><FiYoutube /></a>
                    </div>
                  </div>
                </div>
              </div>
              </div>
      
              {/* Footer Links */}
              <div className="footer-links">
                <div className="f-link1">
                  <h4>Quick Navigations</h4>
                  <ul>
                    <li>Home</li>
                    <li>About Us</li>
                    <li>Partnerships</li>
                    <li>Find a Buddy</li>
                    <li>Resources</li>
                    <li>Events</li>
                    <li>Contact</li>
                  </ul>
                </div>
      
                <div className="f-link1">
                  <h4>Support & Help</h4>
                  <ul>
                    <li>FAQ</li>
                    <li>Patient Support</li>
                    <li>Volunteer Support</li>
                    <li>Accessibility Options</li>
                    <li>AI Translation</li>
                  </ul>
                </div>
      
                <div className="f-link1">
                  <h4>Get Involved</h4>
                  <ul>
                    <li>Become a Volunteer</li>
                    <li>Start Fundraising</li>
                    <li>Partner with Us</li>
                    <li>Donate</li>
                  </ul>
                </div>
      
                <div className="f-link1">
                  <h4>Legal & Trust</h4>
                  <ul>
                    <li>Privacy Policy</li>
                    <li>Terms of Service</li>
                    <li>Disclaimer</li>
                  </ul>
                </div>
      
                <div className="f-link1">
                  <h4>Recognition</h4>
                  <p>
                    BondedThruCancer is a registered nonprofit organization supporting
                    BAME cancer patients worldwide.
                  </p>
                </div>
      
                <div className="news">
                  <h4>Newsletter</h4>
                  <p>
                    Stay informed and inspired with our carefully curated newsletter.
                    Weekly updates, insights, and tips straight to your inbox.
                  </p>
                  <div className="newsletter-form">
                    <input type="email" placeholder="Email Address" />
                    <button className="sub">Subscribe Now</button>
                  </div>
                </div>
              </div>
          
      
            {/* Bottom Strip */}
            <div className="footer-bottom">
              <p>
                © 2025 BondedThruCancer. All rights reserved.
              </p>
              <small>
                BondedThruCancer is a registered nonprofit organization dedicated to
                supporting BAME cancer patients through community, resources, and partnerships.
              </small>
            </div>
          
          </footer>


    </div>
  )
}

export default Nominate