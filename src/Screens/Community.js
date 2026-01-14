import React from 'react'
import Header from "../Components/Header";
import "../Stylingfiles/Communitystyle.css";
import comm from "../Assets/comm.jpg"
import { FaChevronRight } from "react-icons/fa";
import { MdArrowOutward } from "react-icons/md";
import { useState } from "react";
import comm11 from "../Assets/comm11.png";
import comm22 from "../Assets/comm22.png"
import comm33 from "../Assets/comm33.png";
import comm44 from "../Assets/comm44.png";
import Footer from "../Components/Footer";

 
const Community = () => {

  
  const [open, setOpen] = useState(false);

  return (
    <div>
        <Header />
         <div className='online'> 
        <div className='mininav'>
            <ul className='newi'>
                <li><a href='/news'>News</a></li>
                <li><a href='/help'>Help</a></li>
            </ul>
        </div>
        <div className="linon">
          <div className="navvy2">
                      <ul className="cold">
                   <li><a href="#"> <span className="coldgrey">Fundraise</span></a></li>
              
                   <li><a href="#"><FaChevronRight className="crumb-icon" />Community News</a></li> 
                     </ul>
              
                    <button><a href=""><span className="onbutton">Nominate new Story</span></a></button>
              
                    
                    
                  
                  </div>
                  </div>
                   <div className='abt-img'>
            <img src={comm} alt='aboutus'/>
            <h4>Community News</h4>
            <p>These news items are generated and published by BondedThrucancer In this section you’ll find some posts written by the Online Community team in partnership with our Cancer Information Development team. We also feature personal stories from our members.</p>
       <div  style={{
    backgroundColor: "white",}} className='bonded-news'>
                     <div className='bonded-news-c'>
                         {/* <h1>BONDEDTHRUCANCER NEWS</h1> */}
                         <div className='bond-search'>
                             <input type='search' placeholder='search news'/>
                             <button>
                                 <MdArrowOutward className='b-arr'/>
                             </button>
         
                         </div>
                     </div>
         
                 </div>
       
        </div>
               <h2 className="news-head">LATEST NEWS</h2>
            <div className="latest-news-section">
      <h2 className="news-heading"></h2>

      <div className="filter-box">
        <button 
          className="filter-btn" 
          onClick={() => setOpen(!open)}
        >
          Filter by: <span>Topic ▼</span>
        </button>

        {open && (
          <div className="filter-dropdown">
            <p onClick={() => alert("Topic selected!")}>Topic</p>
            <p onClick={() => alert("Group selected!")}>Group</p>
            <p onClick={() => alert("Recent selected!")}>Recent</p>
          </div>
        )}
      </div>
    </div>

       <div className='story latest'>
        
              <div className='latest-cards'>
                <div className='latest-card'>
                    <img src={comm11} alt=''/>
                    <div className='l-txt'>
                        <div className='latest-date'>
                            <button>News</button>
                            <p>14 May,2025</p>
                        </div>
                        <h3>Patient Stories & Survivor Spotlights</h3>
                        <p>Read inspiring stories from those who have faced cancer with courage and resilience. Learn from their journeys, celebrate survivorship, and discover the human side of the fight against cancer</p>
                    </div>
                </div>
        
                <div className='latest-card'>
                    <img src={comm22} alt=''/>
                    <div className='l-txt'>
                        <div className='latest-date'>
                            <button>News</button>
                            <p>14 May,2025</p>
                        </div>
                        <h3>Patient Stories & Survivor Spotlights</h3>
                        <p>Read inspiring stories from those who have faced cancer with courage and resilience. Learn from their journeys, celebrate survivorship, and discover the human side of the fight against cancer</p>
                    </div>
                </div>
        
                <div className='latest-card'>
                    <img src={comm11} alt=''/>
                    <div className='l-txt'>
                        <div className='latest-date'>
                            <button>News</button>
                            <p>14 May,2025</p>
                        </div>
                        <h3>Patient Stories & Survivor Spotlights</h3>
                        <p>Read inspiring stories from those who have faced cancer with courage and resilience. Learn from their journeys, celebrate survivorship, and discover the human side of the fight against cancer</p>
                    </div>
                </div>
        
                <div className='latest-card'>
                    <img src={comm33} alt=''/>
                    <div className='l-txt'>
                        <div className='latest-date'>
                            <button>News</button>
                            <p>14 May,2025</p>
                        </div>
                        <h3>Patient Stories & Survivor Spotlights</h3>
                        <p>Read inspiring stories from those who have faced cancer with courage and resilience. Learn from their journeys, celebrate survivorship, and discover the human side of the fight against cancer</p>
                    </div>
                </div>
        
        
                <div className='latest-card'>
                    <img src={comm44} alt=''/>
                    <div className='l-txt'>
                        <div className='latest-date'>
                            <button>News</button>
                            <p>14 May,2025</p>
                        </div>
                        <h3>Patient Stories & Survivor Spotlights</h3>
                        <p>Read inspiring stories from those who have faced cancer with courage and resilience. Learn from their journeys, celebrate survivorship, and discover the human side of the fight against cancer</p>
                    </div>
                </div>
        
        
                <div className='latest-card'>
                    <img src={comm22} alt=''/>
                    <div className='l-txt'>
                        <div className='latest-date'>
                            <button>News</button>
                            <p>14 May,2025</p>
                        </div>
                        <h3>Patient Stories & Survivor Spotlights</h3>
                        <p>Read inspiring stories from those who have faced cancer with courage and resilience. Learn from their journeys, celebrate survivorship, and discover the human side of the fight against cancer</p>
                    </div>
                </div>
              </div>
        
        
              <div className='seemore'>
                <button>See more</button>
              </div>
        
            </div>
            <Footer />

          
                  </div>
    </div>
  )
}

export default Community