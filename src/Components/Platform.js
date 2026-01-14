import React from 'react'
import { Link } from 'react-router-dom'
import {HiOutlineArrowSmRight } from "react-icons/hi";
import img from '../Assets/img.png'

const Platform = () => {
  return (
    <div className='platform'>
        <div className='platform-c'>
            <div className='platform-top platform-top1'>
                <div className='platform-card'>
                    <div className='pcc'>
                        <img src={img} alt=''/>
                        <div>
                            <h3> Patient Support Team  <Link to=''><HiOutlineArrowSmRight/></Link></h3>
                            <p>Dedicated members who guide patients in navigating the portal, accessing resources, and matching with the right Virtual Buddy Volunteer.</p>

                        </div>
                    </div>
                </div>

                <div className='meet'>
                    <h6>OUR TEAM</h6>
                    <h3>THE PEOPLE BEHIND THE PLATFORM</h3>
                    <p>Our team is made up of committed professionals, advocates, and experts working together to make a difference in the fight against cancer. Learn more about the people who bring passion, knowledge, and care to everything we do.</p>
                </div>

            </div>

            <div className='platform-rows platform-top'>
                <div className='first first1'>
                    <div className='platform-card'>
                        <div className='pcc'>
                            <img src={img} alt=''/>
                            <div>
                                <h3> Patient Support Team  <Link to=''><HiOutlineArrowSmRight/></Link></h3>
                                <p>Dedicated members who guide patients in navigating the portal, accessing resources, and matching with the right Virtual Buddy Volunteer.</p>

                            </div>
                        </div>
                    </div>
                </div>



                <div className='second'>
                    <div className='platform-card'>
                        <div className='pcc'>
                            <img src={img} alt=''/>
                            <div>
                                <h3> Patient Support Team  <Link to=''><HiOutlineArrowSmRight/></Link></h3>
                                <p>Dedicated members who guide patients in navigating the portal, accessing resources, and matching with the right Virtual Buddy Volunteer.</p>

                            </div>
                        </div>
                    </div>

                    <div className='platform-card'>
                        <div className='pcc'>
                            <img src={img} alt=''/>
                            <div>
                                <h3> Patient Support Team  <Link to=''><HiOutlineArrowSmRight/></Link></h3>
                                <p>Dedicated members who guide patients in navigating the portal, accessing resources, and matching with the right Virtual Buddy Volunteer.</p>

                            </div>
                        </div>
                    </div>
                </div>


                <div className='first'>
                    <div className='platform-card'>
                        <div className='pcc'>
                            <img src={img} alt=''/>
                            <div>
                                <h3> Patient Support Team  <Link to=''><HiOutlineArrowSmRight/></Link></h3>
                                <p>Dedicated members who guide patients in navigating the portal, accessing resources, and matching with the right Virtual Buddy Volunteer.</p>

                            </div>
                        </div>
                    </div>
                </div>


            </div>

        </div>
      
    </div>
  )
}

export default Platform
