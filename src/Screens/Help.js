import React from 'react';
import Header from "../Components/Header";
import { MdArrowOutward } from "react-icons/md";
import { NavLink } from 'react-router-dom';
import Footer from "../Components/Footer"

const Help = () => {
  return (
    <div>
        <Header />
            <div style={{ background: '#FAF9F6' }}>
              <div className='abtlist2'>
        
                <NavLink
                  to='/what-we-do'
                  className={({ isActive }) => (isActive ? 'link active-link' : 'link')}
                >
                  <p>News</p>
                </NavLink>
        
               
        
        
                <NavLink
                  to='/help'
                  className={({ isActive }) => (isActive ? 'link active-link' : 'link')}
                >
                  <p>Help</p>
                </NavLink>
        
              
             
        
              </div>
            </div>
         <div className='bonded-news'>
                    <div className='bonded-news-c'>
                        <h1>How Can We Help You?</h1>
                        <p className='pawpaw'>Find answers, connect with support, and get the guidance you need.</p>
                        <div className='bond-search'>
                            <input type='search' placeholder='search news'/>
                            <button>
                                <MdArrowOutward className='b-arr'/>
                            </button>
        
                        </div>
                    </div>
        
                </div>

                <div className="faq-wrappa">
{/* Card 1 */}
<div className="faq-card faqcardfirst">
<div className="faq-left-bar"></div>
<div className="faq-content">
<div className="faq-header">
<h3>Patients & Families</h3>
<span className="arrow">→</span>
</div>
<p className="faq-desc">
FAQs about signing up, finding buddies, using resources?
</p>


<div className="faq-contact">
<span className='caal'>
<strong>Call:</strong> <a href="tel:03783467104">03783467104</a>
</span>
<span className='caal'>
<strong>Email:</strong>{" "}
<a href="mailto:bondedthrucancersupport.org">bondedthrucancersupport.org</a>
</span>
</div>
</div>
</div>


{/* Card 2 */}
<div className="faq-card">
<div className="faq-left-bar"></div>
<div className="faq-content">
<div className="faq-header">
<h3>Volunteers</h3>
<span className="arrow">→</span>
</div>
<p className="faq-desc">
FAQs about becoming a Virtual Buddy, training, responsibilities?
</p>


<div className="faq-contact">
<span className='caal'>
<strong>Call:</strong> <a href="tel:03783467104">03783467104</a>
</span>
<span className='caal'>
<strong>Email:</strong>{" "}
<a href="mailto:bondedthrucancersupport.org">bondedthrucancersupport.org</a>
</span>
</div>
</div>
</div>
{/* Card 2 */}
<div className="faq-card">
<div className="faq-left-bar"></div>
<div className="faq-content">
<div className="faq-header">
<h3>Partners</h3>
<span className="arrow">→</span>
</div>
<p className="faq-desc">
FAQs on collaborations, partnership process, benefits?
</p>


<div className="faq-contact">
<span className='caal'>
<strong>Call:</strong> <a href="tel:03783467104">03783467104</a>
</span>
<span className='caal'>
<strong>Email:</strong>{" "}
<a href="mailto:bondedthrucancersupport.org">bondedthrucancersupport.org</a>
</span>
</div>
</div>
</div>
{/* Card 2 */}
<div className="faq-card">
<div className="faq-left-bar"></div>
<div className="faq-content">
<div className="faq-header">
<h3>General Support</h3>
<span className="arrow">→</span>
</div>
<p className="faq-desc">
Account, accessibility, technical help?
</p>


<div className="faq-contact">
<span className='caal'>
<strong>Call:</strong> <a href="tel:03783467104">03783467104</a>
</span>
<span className='caal'>
<strong>Email:</strong>{" "}
<a href="mailto:bondedthrucancersupport.org">bondedthrucancersupport.org</a>
</span>
</div>
</div>
</div>
</div>
<Footer />
    </div>
  )
}

export default Help