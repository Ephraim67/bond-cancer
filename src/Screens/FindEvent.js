import React from 'react'
import SubHeader from '../Components/SubHeader'
import Header from '../Components/Header'
import { MdArrowOutward } from "react-icons/md";
import img from '../Assets/abt.png'
import { CiCalendar } from "react-icons/ci";
import { IoLocationOutline } from "react-icons/io5";
import Faq from '../Components/Faq'
import Footer from '../Components/Footer'
import img1 from '../Assets/co4.png'
import FundraiseList from '../Components/FundraiseList';


const FindEvent = () => {
  return (
    <div>
        <SubHeader/>
        <Header/>
        <FundraiseList/>

        <div className='bonded-news'>
            <div className='bonded-news-c'>
                <h1>FIND EVENT</h1>
                <div className='bond-search'>
                    <input type='search' placeholder='search event...'/>
                    <button>
                        <MdArrowOutward className='b-arr'/>
                    </button>

                </div>

                <div className='event-search-cards'>
                    <div>
                        <p>Hikes</p>
                    </div>

                    <div>
                        <p>Runs</p>
                    </div>

                    <div>
                        <p>Swim</p>
                    </div>

                    <div>
                        <p>Cycling</p>
                    </div>
                </div>
            </div>

        </div>

        <div className='story latest'>
       
        <div className='latest-cards'>
            <div className='latest-card'>
                <img src={img} alt=''/>
                <div className='l-txt'>
                   
                    <h3>Awareness & Community Events</h3>
                    <p>Join hands with others in walks, vigils, and health fairs that spread knowledge, honor survivors, and remind us all of the power of unity in the fight against cancer.</p>
                    <div className='icon-text-flex'>
                        <CiCalendar className='it-i'/>
                        <span>September</span>
                    </div>
                    <div className='icon-text-flex'>
                        <IoLocationOutline className='it-i'/>
                        <span>United States</span>
                    </div>
                </div>
            </div>

            <div className='latest-card'>
                <img src={img1} alt=''/>
                <div className='l-txt'>
                   
                    <h3>Awareness & Community Events</h3>
                    <p>Join hands with others in walks, vigils, and health fairs that spread knowledge, honor survivors, and remind us all of the power of unity in the fight against cancer.</p>
                    <div className='icon-text-flex'>
                        <CiCalendar className='it-i'/>
                        <span>September</span>
                    </div>
                    <div className='icon-text-flex'>
                        <IoLocationOutline className='it-i'/>
                        <span>United States</span>
                    </div>
                </div>
            </div>

            <div className='latest-card'>
                <img src={img} alt=''/>
                <div className='l-txt'>
                   
                    <h3>Awareness & Community Events</h3>
                    <p>Join hands with others in walks, vigils, and health fairs that spread knowledge, honor survivors, and remind us all of the power of unity in the fight against cancer.</p>
                    <div className='icon-text-flex'>
                        <CiCalendar className='it-i'/>
                        <span>September</span>
                    </div>
                    <div className='icon-text-flex'>
                        <IoLocationOutline className='it-i'/>
                        <span>United States</span>
                    </div>
                </div>
            </div>

            <div className='latest-card'>
                <img src={img1} alt=''/>
                <div className='l-txt'>
                   
                    <h3>Awareness & Community Events</h3>
                    <p>Join hands with others in walks, vigils, and health fairs that spread knowledge, honor survivors, and remind us all of the power of unity in the fight against cancer.</p>
                    <div className='icon-text-flex'>
                        <CiCalendar className='it-i'/>
                        <span>September</span>
                    </div>
                    <div className='icon-text-flex'>
                        <IoLocationOutline className='it-i'/>
                        <span>United States</span>
                    </div>
                </div>
            </div>


            <div className='latest-card'>
                <img src={img} alt=''/>
                <div className='l-txt'>
                   
                    <h3>Awareness & Community Events</h3>
                    <p>Join hands with others in walks, vigils, and health fairs that spread knowledge, honor survivors, and remind us all of the power of unity in the fight against cancer.</p>
                    <div className='icon-text-flex'>
                        <CiCalendar className='it-i'/>
                        <span>September</span>
                    </div>
                    <div className='icon-text-flex'>
                        <IoLocationOutline className='it-i'/>
                        <span>United States</span>
                    </div>
                </div>
            </div>

            <div className='latest-card'>
                <img src={img1} alt=''/>
                <div className='l-txt'>
                   
                    <h3>Awareness & Community Events</h3>
                    <p>Join hands with others in walks, vigils, and health fairs that spread knowledge, honor survivors, and remind us all of the power of unity in the fight against cancer.</p>
                    <div className='icon-text-flex'>
                        <CiCalendar className='it-i'/>
                        <span>September</span>
                    </div>
                    <div className='icon-text-flex'>
                        <IoLocationOutline className='it-i'/>
                        <span>United States</span>
                    </div>
                </div>
            </div>
        </div>


        <div className='see'>
            <button>See more</button>
        </div>

        </div>

        <Faq/>
        <Footer/>

    </div>
  )
}

export default FindEvent