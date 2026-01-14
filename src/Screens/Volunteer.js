import React from 'react'
import "../Stylingfiles/VolunteerForm.css"
import Header from '../Components/Header';
import Footer from "../Components/Footer";
import { FaChevronRight } from "react-icons/fa";
import vol1 from    "../Assets/vol1.jpg"
import vol2 from    "../Assets/vol2.jpg"
import vol3 from    "../Assets/vol3.jpg"
import vol4 from    "../Assets/vol4.jpg"
import vol5 from    "../Assets/vol5.jpg"
import { FaArrowRight } from "react-icons/fa";
import { SlEarphonesAlt } from "react-icons/sl";
import { MdOutlineLaptopMac } from "react-icons/md";
import { GiSpeaker } from "react-icons/gi";
import { MdOutlinePolicy } from "react-icons/md";
import headset from   "../Assets/headset.png";
import person from "../Assets/person.png";
import people from "../Assets/people.png";
import create from "../Assets/create.png";
import applyone from "../Assets/applyone.jpg";
import applytwo from "../Assets/applytwo.jpg";
import applythree from "../Assets/applythree.jpg";
import info1 from "../Assets/info1.jpg";
import info2 from "../Assets/info2.jpg"
import info3 from "../Assets/info3.jpg"
import storyone from "../Assets/storyone.jpg"
import storytwo from "../Assets/storytwo.jpg"
import storythree from "../Assets/storythree.png"
import Faq from "../Components/Faq"

const Volunteer = () => {
  return (
    <div>
      <Header />
        <div className="linon">
                <div className="navvy2">
                            <ul className="cold">
                         <li><a href="#"> <span className="coldgrey">Resources</span></a></li>
                    
                         <li><a href="#"><FaChevronRight className="crumb-icon" />Volunteer</a></li> 
                           </ul>
                    
                          <button><a href=""><span className="onbutton">Apply to volunteer</span></a></button>
                    
                          
                          
                        
                        </div>
                        </div>
      <div className="fundraiser-container fundcolor">
      <div className="fundraiser-image">
      <img src={vol1} alt="Star of the Month" />
      </div>
     <div className="fundraiser-content">
        <h1>
          VOLNTEER WITH US
        </h1>
        <p>
       Joining our volunteer team is a powerful way to bring hope, care, and comfort to individuals and families affected by cancer. Whether you have a few hours a month or more time to give, your contribution can make a lasting difference.
        </p>
        <div className="fundraiser-buttons">
        
           <div className='flex-button'>
        <button className='apply-button'>Find a volunteering role</button>
        </div>  
        </div>
      </div>
      </div>
      <div className='volopp'>
        <div className='vol-imageall'>
        <div className='vol-image'>
           <div className='vol-imageoo'>
      <div className='vol-flex1'>
        <img src={vol2} alt=""   />
        </div> 
      <div className='vol-flex2'>
        <img src={vol3} alt=""   />
        </div> 
       </div>
       <div className='vol-image1'>
      <div className='vol-flex3'>
        <img src={vol4} alt=""   />
        </div> 
     <div className='vol-flex4'>
        <img src={vol5} alt=""   />
        </div> 
       </div>
        </div>
        </div>
        <div className='volunteer-text'>
          <h3>VOLUNTEERING OPPURTUNITIES</h3>
          <div className='local'>
            <div className='local-mic'>
              <SlEarphonesAlt className="ear-icon"/>
              <h6>Local Support</h6>
              <FaArrowRight className="arrow-icony"/>

            </div>
            <p>In-person roles at hospitals, care centers, or community events</p>
          </div>
          <div className='local'>
            <div className='local-mic'>
              <MdOutlineLaptopMac  className="ear-icon"/>
              <h6>Virtual Volunteering</h6>
              <FaArrowRight className="arrow-icony"/>

            </div>
            <p>Support groups, helplines, and advocacy from home</p>
          </div>
          <div className='local'>
            <div className='local-mic'>
              <GiSpeaker className="ear-icon"/>
              <h6>Awareness Campaigns</h6>
              <FaArrowRight className="arrow-icon"/>

            </div>
            <p>Participate in World Cancer Day, Breast Cancer Awareness Month, and more</p>
          </div>
          <div className='local'>
            <div className='local-mic'>
              <MdOutlinePolicy className="ear-icon" />
              <h6>Advocacy and Policy</h6>
              <FaArrowRight className="arrow-icon"/>

            </div>
            <p>Join initiatives that shape cancer care and support systems</p>
          </div>
        </div>
      </div>
      <div className='volunteer-two'>
        <h3>Why Volunteer for bondedthrucancer?</h3>
        <p>Discover how your time and compassion can bring comfort, strength, and hope to those impacted by cancer through BondedThruCancer.</p>
        <div className='volunteer-boxes'>
          <div className='boxes-one'>
           <div className='heady'> 
            <img src={headset} alt="" /></div>
            <h5>Provide emotional and practical support</h5>
            <p>Offer comfort, guidance, and everyday help to those navigating their cancer journey.</p>

          </div>
          <div className='boxes-one'>
            <div className='heady'>
              <img src={person} alt="" /></div>
            <h5>Gain valuable skills in communication</h5>
            <p>Develop empathy, active listening, and support skills that make a lasting difference.</p>

          </div>
          <div className='boxes-one'>
            <div className='heady'>
              <img src={people} alt="" /></div>
            <h5>Be part of a caring, passionate community</h5>
            <p>Join a network of volunteers and patients united by compassion and shared purpose.</p>

          </div>
          <div className='boxes-one'>
           <div className='heady'>
             <img src={create} alt="" /></div>
            <h5>Create positive change in the fight against cancer</h5>
            <p>Contribute your time and heart to building a more inclusive and hopeful future.</p>

          </div>
        </div>
      </div>
      <div className='get-involved'>
        <h2>How to Get Involved</h2>
        <div className='appplyall'>
          <div className='apply-one-first'>
         <div className='apply-image'>
          <img src={applyone} alt="" /></div> 
          <div className='apply-text'>
            <h6>Apply Online</h6>
            <p>Becoming a volunteer starts with a simple step — filling out our quick and easy online application form. This helps us learn more about you, your interests, and the unique strengths you can bring to supporting patients on their journey.</p>
            </div>
          </div>
          <div className='apply-one'>
             <div className='apply-text'>
            <h6>Attend Orientation</h6>
            <p>Once your application is received, you’ll be invited to attend orientation. Here, you’ll gain essential knowledge, resources, and training to prepare you for your role, while also meeting other passionate volunteers who share your commitment.</p>
            </div>
            <div className='apply-image'> <img src={applytwo} alt="" /></div>
           
          </div>
          <div className='apply-one'>
           <div className='apply-image'>  <img src={applythree} alt="" /></div>
            <div className='apply-text'>
            <h6>Begin Volunteering</h6>
            <p>With your orientation complete, you’ll be ready to begin volunteering. From offering a listening ear to sharing valuable resources, this is where you can connect directly with patients and provide the compassionate support they need most.</p>
            </div>
          </div>
        </div>
      <div className='flex-button'>
        <button className='apply-button'>Apply to Volunteer</button>
        </div>  
      </div>
<div className='volunteer-resources'>
  <h5>Volunteer Resources</h5>
  <p>Essential tools and guides to support you in making a meaningful impact</p>
  <div className='volunteer-online'>
     <div className='online-local'>
      <div className='online-image'> 
        <img src={info1} alt=""  />
        </div> 
            <div className='online-mic'>
            
              <h6>Online cancer Informations</h6>
              <FaArrowRight className='arrow-icon'/>

            </div>
            <p>Our information is free, written by experts and covers everything from diagnosis and treatment to supporting someone with cancer.</p>
          </div>
     <div className='online-local'>
      <div className='online-image'> 
        <img src={info2} alt=""  />
        </div> 
            <div className='online-mic'>
            
              <h6>Volunteer Handbook</h6>
              <FaArrowRight className='arrow-icon'/>

            </div>
            <p>A downloadable guide outlining expectations, policies, roles, and best practices for volunteering with us.</p>
          </div>
     <div className='online-local'>
      <div className='online-image'> 
        <img src={info3} alt=""  />
        </div> 
            <div className='online-mic'>
            
              <h6>Volunteer Stories</h6>
              <FaArrowRight  className='arrow-icon'/>

            </div>
            <p>Read personal stories from volunteers, friends and family about how they were affected by a loved one's cancer.</p>
          </div>

  </div>
</div>

<div className='allstories'>
  <h3>Stories From Volunteers</h3>
    <div className='allstories-boxes'>
      <div className='card-flexy'>
          <div className='cappy'>
                        <div className='late-date'>
                            <button className='storybtn'>Story</button>
                            <p>14 May,2025</p>
                        </div>
                        <h3>Steph James,BondedThruCancer Local Supports</h3>
                        <p>I would encourage anyone thinking about volunteering for Macmillan to go for it. It'll open your horizons and make you feel good. You don’t have to give much time or stretch your mind too much, and it’ll give you purpose and focus.</p>
                    </div>
                  <div className='cardimg'> <img src={storyone} alt=''/></div> 
                  
                </div>
                </div>
    <div className='allstories-boxes'>
      <div className='card-flexy'>
           <div className='cardimg'> <img src={storytwo} alt=''/></div> 
          <div className='cappy'>
                        <div className='late-date'>
                            <button className='storybtn'>Story</button>
                            <p>14 May,2025</p>
                        </div>
                        <h3>Chris Tison,BondedThruCancer Fundraising Team</h3>
                        <p>I would encourage anyone thinking about volunteering for Macmillan to go for it. It'll open your horizons and make you feel good. You don’t have to give much time or stretch your mind too much, and it’ll give you purpose and focus.</p>
                    </div>
               
                  
                </div>
                </div>
    <div className='allstories-boxes'>
      <div className='card-flexy'>
          <div className='cappy'>
                        <div className='late-date'>
                            <button className='storybtn'>Story</button>
                            <p>14 May,2025</p>
                        </div>
                        <h3>Jerry Ben,BondedThruCancer Medical Support Team</h3>
                        <p>I would encourage anyone thinking about volunteering for Macmillan to go for it. It'll open your horizons and make you feel good. You don’t have to give much time or stretch your mind too much, and it’ll give you purpose and focus.</p>
                    </div>
                  <div className='cardimg'> <img src={storythree} alt=''/></div> 
                  
                </div>
                </div>
               <div className='flex-button' ><button className='apply-button'>Load more stories</button></div>
</div>
<Faq />

      <Footer />

    </div>
  )
}

export default Volunteer