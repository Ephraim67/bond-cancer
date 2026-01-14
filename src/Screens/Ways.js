import React from 'react';
import Header from '../Components/Header';
import "../Stylingfiles/waystyle.css";
import { NavLink } from 'react-router-dom';
import shoe1 from "../Assets/shoe1.png";
import shoe2 from "../Assets/shoe2.png";
import shoe3 from "../Assets/shoe3.png";
import flowbite from "../Assets/flowbite.png"
import kick1 from "../Assets/kick1.jpg";
import kick2 from "../Assets/kick2.jpg";
import newsbox from "../Assets/newsbox.jpg"
import Footer from "../Components/Footer"
const Ways = () => {
  return (
    <div>
        <Header />
        <div className='funnyway'>
        <div className="fundant fundanty">
        <h2>Fundraise</h2>
             <div style={{ background: '#FAF9F6' }} className='double-lab'>
                      <div className='abtlist3'>
                
                        <NavLink
                          to='/what-we-do'
                          className={({ isActive }) => (isActive ? 'link active-link' : 'link')}
                        >
                          <p>Organize an event</p>
                        </NavLink>
                
                       
                
                
                        <NavLink
                          to='/help'
                          className={({ isActive }) => (isActive ? 'link active-link' : 'link')}
                        >
                          <p>Find an event</p>
                        </NavLink>
                
                        <NavLink
                          to='/help'
                          className={({ isActive }) => (isActive ? 'link active-link' : 'link')}
                        >
                          <p>Online Community</p>
                        </NavLink>
                
                        <NavLink
                          to='/ways'
                          className={({ isActive }) => (isActive ? 'link active-link' : 'link')}
                        >
                          <p>Ways to Fundraise</p>
                        </NavLink>
                
                      
                     
                
                      </div>
                    </div>
                     <div className='aboutface'>
          <h3>Every Effort Counts – <span className="funblue">Discover</span><br /> Creative Ways to Fundraise</h3>
          <p>Fundraising for BondedThruCancer is exciting and rewarding. There are plenty of ways to raise money for charity, from all-action sponsored runs, swims and hikes, to gaming challenges and social events. No matter what your interests are, there’s sure to be something for everyone.</p>
        </div>
        </div>
        </div>
       

        <div className='shoebase'>
          <div className='shoepop'>
            <div className='shoe1'>
              <div className='shoeimage'>
                <img src={shoe1} alt="shoepic" />
              
                </div>
                <h4>Charity walks and hikes</h4>
                <p>If you're doing a hike, walk or trek for Macmillan, you will find everything you need to get you ready for your challenge.</p>
              </div>
            <div className='shoe1'>
              <div className='shoeimage'>
                <img src={shoe2} alt="shoepic" />
                </div>
                <h4>Charity walks and hikes</h4>
                <p>If you're doing a hike, walk or trek for Macmillan, you will find everything you need to get you ready for your challenge.</p>
              </div>
            <div className='shoe1'>
              <div className='shoeimage'>
                <img src={shoe3} alt="shoepic" />
                </div>
                <h4>Charity walks and hikes</h4>
                <p>If you're doing a hike, walk or trek for Macmillan, you will find everything you need to get you ready for your challenge.</p>
              </div>
            </div>
          </div>
          <div className='tools'>
            <h2>Fundraising tips and tools</h2>
            <p>Whatever you're doing to raise money, we're here to support you in planning a charity event. From tips to help you fundraising online, social media advice and tools to download, we've got everything you need to smash your target.</p>
            <div className='kickstart'>

              <div className='kick1'>
                <div className='kick1-image'>
                  <img src={kick1}  alt="girl"/>
                </div>
                <div className='kick1-text'>
                <h5>2 tips to kickstart your fundraising</h5>
                <h6>Get your fundraising off to a winning start with our tops tips for day one.</h6>
                </div>
              </div>
              <div className='kick2'>
                <div className='kick1-image'>
                  <img src={kick2}  alt="girl"/>
                </div>
                <div className='kick1-text'>
                <h5>2 tips to kickstart your fundraising</h5>
                <h6>Get your fundraising off to a winning start with our tops tips for day one.</h6>
                </div>
              </div>
             
            </div>
          </div>

          <div className='newslatar'>
            <div className='newslatar-text'>
              <h6>NEWSLETTER</h6>
              <h3>Stay Ahead with the Latest Insights</h3>
              <p>Stay informed and inspired with our carefully curated newsletter. Every week, we bring you the latest trends, expert insights, and practical tips—all delivered straight to your inbox.</p>
              <div className='form-boxy'>
                <input type='email' />
                <button>Subscribe Now</button>
              </div>
              
            </div>
            <div className='newslatar-image'>
              
                  <img src={newsbox}  alt="newsbox"/>
                

            </div>
          </div>
          <Footer />
        </div>
    
  )
}

export default Ways