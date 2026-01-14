import React from 'react'
import SubHeader from '../Components/SubHeader'
import Header from '../Components/Header'
import FundraiseList from '../Components/FundraiseList'
import fund from "../Assets/list1.png"; 
import img from '../Assets/list-img.png'
import Footer from '../Components/Footer';
import { Link } from 'react-router-dom';

const OrganizeEvent = () => {
  return (
    <div>
      <SubHeader/>
      <Header/>
      <FundraiseList/>
        <div className="fundraiser-container">
            <div className="fundraiser-image">
            <img src={fund} alt="Star of the Month" />
            </div>
        
            <div className="fundraiser-content">
                <h3>Want to organize an event to raise money?</h3>
                <h1>
                Join Our Cancer Awareness Event
                </h1>
                <p>
                Come together with survivors, families, and supporters to raise awareness, share stories, and fund life-changing support for BAME cancer patients.
                </p>
                <div className="fundraiser-buttons">
                <button className="btn learn-more">Contact Us</button>
                <Link to='/fund-registration'><button className="btn start-fundraising">Get your fundraising pack and register event</button></Link>
                </div>
            </div>
        </div>

        <div className='fund-raiser-tips'>
            <div className='fund-raiser-tips-c'>
                <h2>Fundraising tips and tools</h2>
                <p>Whatever you're doing to raise money, we're here to support you in planning a charity event. From tips to help you fundraising online, social media advice and tools to download, we've got everything you need to smash your target.</p>

                <div className='fund-raiser-tips-flex'>
                    <div className='fund-raiser-tips-flex1'>
                        <img src={img} alt='images'/>
                        <div className='fund-raiser-tips-flex-text'>
                            <div>
                                <h4>2 tips to kickstart your fundraising</h4>
                                <p>Get your fundraising off to a winning start with our tops tips for day one.</p>
                            </div>
                        </div>
                    </div>


                    <div className='fund-raiser-tips-flex1'>
                        <img src={img} alt='images'/>
                        <div className='fund-raiser-tips-flex-text'>
                            <div>
                                <h4>2 tips to kickstart your fundraising</h4>
                                <p>Get your fundraising off to a winning start with our tops tips for day one.</p>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </div>
        <Footer/>
    </div>
  )
}

export default OrganizeEvent
