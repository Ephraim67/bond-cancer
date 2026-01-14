import React from 'react'
import Header from '../Components/Header'
import AboutList from './AboutList'
import { BsInfoCircle } from "react-icons/bs";
import { Link } from 'react-router-dom';
import l1 from '../Assets/l1.png'
import l2 from '../Assets/l2.png'
import l3 from '../Assets/l3.png'
import l4 from '../Assets/l4.png'
import Footer from '../Components/Footer';


const Contact = () => {
  return (
    <div>
        <Header/>
        <AboutList/>
        <div className='contact-us-hero'>
            <div className='dk'></div>
            <h3>Contact Us</h3>
            <p>We’re here to support you, answer your questions, and guide your next step</p>
        </div>

        <div className='contact-info-container'>
            <div className='contact-info'>
                <div className='contact-info-c'>
                    <BsInfoCircle className='c-ii'/>
                    <p>We understand that reaching out can feel overwhelming, but you are not alone. Our team is here to listen, answer your questions, and guide you toward the support and care you need — with compassion and respect at every step.</p>
                </div>
            </div>
        </div>

        <div className='on-this-page'>
            <h3>On this page</h3>
            <div>
                <p><Link to='/'>Contact our bondedThruCancer Support Line</Link></p>
                <p><Link to='/'>Fundraising,events or donations</Link></p>
                <p><Link to='/'>Volunteering</Link></p>
                <p><Link to='/'>Jobs or internships</Link></p>
                <p><Link to='/'>Our offices</Link></p>
            </div>
        </div>

        <div className='support-lines'>
            <div className='support-lines-c'>

                <h5>Contact Us</h5>
                <h2>BondedThruCancer Support Lines</h2>
                <p>If you have a question about cancer, or you just need someone to listen, you can chat to our trained advisors and cancer information specialist nurses on the <a href='/'>BondedThruCancer Support Line</a></p>
                <br/> <br/>

                <h2>Fundraising,Events or Donations</h2>
                <p>If you have questions about fundraising, events, donations or Macmillan events, contact our Supporter Care team:</p>
                <p>Call: <a href='/'>0228866748853</a>, Monday to Friday 9:00am to 4:00pm</p>
                <p><a href='/'>Email our support team</a></p>

                <br/>

                <h3>Sending donation by post</h3>
                <p>We're extremely grateful for your support. Please read our information about how to donate including where to send postal donations. <Link to='/'>how to donate</Link></p>

            </div>
        </div>


        <div className='support-lines volunteering'>
            <div className='support-lines-c'>
                <h2>Volunteering</h2>
                <p>If you are interested in volunteering for Macmillan you can browse available <Link to='/'>Volunteering opportunities</Link> in your area or by type of role.</p>

                <br/>
                <p>If you have any questions about volunteering, you can:</p>
                <p>Email: <a href='/'>Volunteering@bondedthrucancer.org</a></p>
                <p>Call our support team on <a href='/'>03366779231</a>, Monday to Friday</p>
            </div>
        </div>


        <div className='support-lines'>
            <div className='support-lines-c'>
                <h2>Share feedback or make a complaint</h2>
                <p>We value your feedback and take every concern seriously. If you want to share your experience or <a href='/'>make a complaint</a>,please let us know.</p>

                <p>Email: <a href='/'>Volunteering@bondedthrucancer.org</a></p>
                <p>To share feedback about BondedThrucancer,please fill in our  <Link to='/'>Feedback form.</Link></p>
            </div>
        </div>

         <div className='support-lines volunteering'>
            <div className='support-lines-c'>
                <h2>Jobs and internships</h2>
                <h4>Interested in working with us?</h4>
                <p>Email: <a href='/'>Philanthropicservice@bondedthrucancer.org</a></p>
                <p>Call: <a href='/'>03899564746</a></p>
                <p>Learn more about: <a href='/'>jobs and internships</a></p>

            </div>
        </div>


        <div className='support-lines'>
            <div className='support-lines-c'>
                <h2>Our offices</h2>
                <h3>Reach out to BondedThruCancer’s head office</h3>
                <p>For business and sales enquiries, or to contact a BondedThruCancer member of staff, you can</p>
                <p>Call us on: <a href='/'>03899564746</a></p>
                <p>Email us using ou: <a href='/'>Online form</a></p>

            </div>
        </div>


         <div className='support-lines volunteering'>
            <div className='support-lines-c'>
                <h2>BondedThruCancer’s office locations</h2>
                <p>BondedThruCancer has 4 offices: In Nigeria,United States and Brazil</p>
                <br/>
       
                <div className='loc-flex'>
                    <img src={l1} alt='images'/>
                    <div>
                        <h3>United States (Head Office)</h3>
                        <p>The Forge, 3rd Floor, Bronze Building,</p>
                        <p>105 Sumner Street, United States SE1 9HZ <a href='/'>See our United States office on Google map</a></p>
                    </div>

                </div>


                <div className='loc-flex'>
                    <img src={l2} alt='images'/>
                    <div>
                        <h3>United States (Branch)</h3>
                        <p>275 Seventh Avenue, 22nd Floor</p>
                        <p>New York, NY 10001 <a href='/'>See our United States office on Google map</a></p>
                    </div>

                </div>


                <div className='loc-flex'>
                    <img src={l3} alt='images'/>
                    <div>
                        <h3>Nigeria (Branch)</h3>
                        <p>Abiola Bookshop,</p>
                        <p>360 Herbert Macaulay Way, Yaba 101245, Lagos, Nigeria <a href='/'>See our United States office on Google map</a></p>
                    </div>

                </div>

                <div className='loc-flex'>
                    <img src={l4} alt='images'/>
                    <div>
                        <h3>Brazil (Branch)</h3>
                        <p> Alameda Lorena,</p>
                        <p> 131, sala 116, São Paulo, SP, 01402-000, Brazil <a href='/'>See our United States office on Google map</a></p>
                    </div>

                </div>

            </div>
        </div>

        <Footer/>

    </div>
  )
}

export default Contact
