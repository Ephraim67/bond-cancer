import React from 'react'
import img1 from '../Assets/f1.png'
import img2 from '../Assets/f2.png'
import img3 from '../Assets/f3.png'
import img4 from '../Assets/f4.png'


const Why = () => {


  return (
    <div style={{background: '#FAF9F6'}}>
        <div className='why'>
        <div className='why-top'>
            <h2>WHY SUPPORT BONDEDTHRUCANCER</h2>
            <p>Supporting BondedThruCancer means standing with BAME cancer patients who often face cultural, language, and faith-based barriers in their care. </p>
        </div>

        <div className='why-flex'>
            <div className='w-f1'>
                <div>
                    <img src={img1} alt='images'/>
                    <h4>Personalized Support That Understands You</h4>
                    <p> Get matched with a Virtual Buddy Volunteer who shares your language, culture, or faith—so you never feel alone on your cancer journey.</p>
                </div>

            </div>

            <div className='w-f1'>
                <div>
                    <img src={img2} alt='images'/>
                    <h4>Access Trusted Resources Anytime</h4>
                    <p>Explore guides, articles, and advice created with BAME patients in mind, tailored to your unique needs and available in multiple languages.</p>
                </div>

            </div>



            <div className='w-f1'>
                <div>
                    <img src={img3} alt='images'/>
                    <h4>Build Meaningful Connections</h4>
                    <p>Join a caring community where patients, families, and volunteers come together to share experiences, encouragement, and hope.</p>
                </div>

            </div>



            <div className='w-f1'>
                <div>
                    <img src={img4} alt='images'/>
                    <h4>Empowering Through Partnerships</h4>
                    <p>Benefit from collaborations with hospitals, charities, and advocacy groups working to ensure equitable cancer care for all communities.</p>
                </div>

            </div>

        </div>
        
        </div>
    </div>
  )
}

export default Why