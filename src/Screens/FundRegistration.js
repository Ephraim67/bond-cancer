import React from 'react'
import SubHeader from '../Components/SubHeader'
import Header from '../Components/Header'
import FundraiseList from '../Components/FundraiseList'
import img from '../Assets/reg.png'
import Footer from '../Components/Footer'

const FundRegistration = () => {
  return (
    <div>
        <SubHeader/>
        <Header/>
        <FundraiseList/>
        <div className='fund-raiser-tips'>
            <div className='fund-raiser-tips-c'>
                <h2>Get your free fundraising pack</h2>
                <p>Select any package of your choice and fill the form below to get started.</p>

                <div className='fund-raiser-tips-flex'>
                    <div className='fund-raiser-tips-flex1'>
                        <img src={img} alt='images'/>
                        <div className='fund-raiser-tips-flex-text'>
                            <div>
                                <p>A free digital fundraising pack</p>
                            </div>
                        </div>
                    </div>


                    <div className='fund-raiser-tips-flex1'>
                        <img src={img} alt='images'/>
                        <div className='fund-raiser-tips-flex-text'>
                            <div>
                                <p>Dedicated support to help with your fundraising</p>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </div>

        <div className='fund-registration'>
            <div className='fund-registration-c'>
                <h2>Personal Informations</h2>
                <div>
                    <p>Full Name</p>
                    <input type='text' placeholder='Full name'/>
                </div>
                <div>
                    <p>Phone Number</p>
                    <input type='tel' placeholder='+234'/>
                </div>

                <div>
                    <p>Email Address</p>
                    <input type='email' placeholder='Email'/>
                </div>

                <div>
                    <p>Title</p>
                    <input type='text' placeholder='Type here...'/>
                </div>

                <div>
                    <p>Age Grade</p>
                    <select>
                        <option value=''></option>
                    </select>
                </div>

                <div>
                    <p>Description</p>
                    <textarea placeholder='Write us...'></textarea>
                </div>

                <button>Submit</button>
            </div>

            <div className='speak-to-team'>
                <h4>Want to speak with our team?</h4>
                <p>We’re here to listen and support you—reach out to our team anytime.</p>
                <p>Call: <a href='/'>03978821904</a></p>
            </div>
        </div>

        <Footer/>
    </div>
  )
}

export default FundRegistration