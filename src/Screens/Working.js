import React from 'react'
import Header from '../Components/Header'
import AboutList from '../Components/AboutList'
import fundao from "../Assets/work.png"; 
import img from '../Assets/frame1.png'
import img2 from '../Assets/frame2.png'
import img3 from '../Assets/frame3.png'
import img4 from '../Assets/frame4.png'
import career from '../Assets/insplash1.png'
import benefit from '../Assets/insplash2.png'
import vol from '../Assets/vol.png'
import Footer from '../Components/Footer';


const Working = () => {
  return (
    <div>
        <Header/>
        <AboutList/>

        <div className="fundraiser-container">
            <div className="fundraiser-image">
              <img src={fundao} alt="Star of the Month" />
            </div>
        
            <div className="fundraiser-content">
            <h1>
                TOGETHER, WE MAKE A GREATER IMPACT
            </h1>
            <p>
                From your first consultation to ongoing care, our team collaborates with you and your loved ones to create a personalized path forward.
            </p>
            <div className="fundraiser-buttons">
                <button className="btn learn-more">Read about our partnerships</button>
                <button className="btn start-fundraising">Become a partner</button>
            </div>
            </div>
        </div>


        <div className='what-to-expect'>
            <h2>WHAT TO EXPECT</h2>

            <div className='expect-card extra-border'>
                <img src={img} alt='images'/>
                <div className='expect-txt'>
                    <div>
                        <h4>Initial Consultation</h4>
                        <p>Your journey with us begins with a compassionate and thorough first meeting. During this consultation, our specialists take time to understand your medical history, current diagnosis, and personal concerns. We listen closely, answer your questions, and begin building a relationship of trust that will guide your care.</p>
                    </div>
                </div>

            </div>


            <div className='expect-card expect-flip'>
                
                <div className='expect-txt'>
                    <div>
                        <h4>Personalized Care Plan</h4>
                        <p>No two patients are alike, and neither are our treatment strategies. After careful evaluation, our multidisciplinary team designs a tailored care plan that combines the latest medical advancements with your unique needs and preferences. This plan serves as your roadmap, ensuring clarity and confidence at every step.</p>
                    </div>
                </div>

                <img src={img2} alt='images'/>

            </div>


            <div className='expect-card'>
                <img src={img3} alt='images'/>
                <div className='expect-txt'>
                    <div>
                        <h4>Support Services</h4>
                        <p>Healing goes beyond medical treatment. That’s why we offer a wide range of supportive services, including counseling, nutrition guidance, pain management, and survivorship programs. Our goal is to care for the whole person—helping you and your loved ones feel supported physically, emotionally, and spiritually.</p>
                    </div>
                </div>

            </div>


            <div className='expect-card expect-flip'>
                
                <div className='expect-txt'>
                    <div>
                        <h4>Active Treatment</h4>
                        <p>When it’s time to begin treatment, you’ll have a dedicated team supporting you throughout the process. Whether your plan involves surgery, chemotherapy, radiation, immunotherapy, or a combination of therapies, we provide expert care, close monitoring, and ongoing adjustments to achieve the best possible outcomes.</p>
                    </div>
                </div>

                <img src={img4} alt='images'/>

            </div>

        </div>


        <div className='grow-your-career'>
            <div className='grow-your-career-c'>
                <div>
                    <h6><span>BONDEDTHRUCANCER</span> CAREER</h6>
                    <h3>Grow Your Career. Change Lives.</h3>
                    <p>At Macmillan you'll find talented people working together to do whatever it takes to support people living with cancer. Our staff have a direct impact on people's lives, so if you're ready to explore your potential, this could be the place for you.</p>
                    <button>Join our team</button>
                </div>
                <img src={career} alt=''/>
            </div>
        </div>



        <div className='grow-your-career career-benefit'>
            <div className='grow-your-career-c'>
                 <img src={benefit} alt=''/>
                <div>
                    <h3>Benefits of Working for Bondedthrucancer</h3>
                    <p>At BondedThruCancer, we want you to have the tools you need to do whatever it takes to support people living with cancer. Equity, diversity and inclusion, and staff well-being are at the heart of everything we do.</p>
                    <button>See Benefits</button>
                </div>
               
            </div>
        </div>


        <div className='grow-your-career'>
            <div className='grow-your-career-c'>
                 <img src={vol} alt=''/>
                <div>
                    <h3>Volunteer with us</h3>
                    <p>Our volunteers play a key role in helping us to be there for people with cancer, right from the moment of diagnosis and for however long they need us.</p>
                    <button>Find out about volunteering</button>
                </div>
               
            </div>
        </div>

        <Footer/>
      
    </div>
  )
}

export default Working
