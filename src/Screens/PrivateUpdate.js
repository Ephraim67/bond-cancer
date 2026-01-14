import React from 'react'
import SubHeader from '../Components/SubHeader'
import Header from '../Components/Header'
import { Link } from 'react-router-dom'
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import img from '../Assets/Ellipse 15.png'
import { TbMessageCircle } from "react-icons/tb";
import { TbBell } from "react-icons/tb";
import { FaRegEye } from "react-icons/fa";
import img1 from '../Assets/image 509.png'
import Footer from '../Components/Footer'


const PrivateUpdate = () => {
  return (
    <div>
        <SubHeader/>
        <Header/>

        <div className='news-help'>
            <Link to=''>News</Link>
            <Link to=''>Help</Link>
        </div>

        <div className='private-update'>
            <div className='private-update-c'>
                <div>
                    <p><span>Community</span> <span><MdOutlineKeyboardArrowRight /></span> <span>Private messaging Update</span></p>
                </div>
                <Link to=''><button>Nominate new story</button></Link>
            </div>
        </div>

        <div className='private-messaging'>
            <h2>Private Messaging Update</h2>

            <div className='moderator'>
                <div className='m-img'>
                    <img src={img} alt='images'/>
                    <div>
                        <p>Moderator,</p>
                        <p>Bondedthrucancer</p>
                    </div>


                </div>

                <p style={{color:'#777777'}}>3 months ago</p>

            </div>

            <div className='moderate-list'>

                <div>
                    <TbMessageCircle className='m-ii'/>
                    <span>23 replies</span>
                </div>

                <div>
                    <TbBell className='m-ii'/>
                    <span>subscribers</span>
                </div>

                <div>
                    <FaRegEye className='m-ii'/>
                    <span>views</span>
                </div>

            </div>


            <div className='private-img-text'>
                <img src={img1} alt='images'/>
                <p>Hi everyone,</p>
                <p>So finished chemo 4 weeks ago and the treatment plan was always to do 15 sessions of radiotherapy afterwards. I am due to start next Thursday. </p>
                <p>At my last oncology appointment I raised the question about reconstruction (I had a mastectomy). My surgeon at the time said to bear in mind that if I had radiotherapy then I would not be able to have implant reconstruction (they think I can’t have diep flap reconstruction as I’m very slim). I did a lot of research and found that some people have a tissue expander put in before radiotherapy then after radiotherapy that is removed and a proper implant put in. I mentioned that to the oncologist (as no one had mentioned tissue expanders to me before) and he said he would take it to the board and get back to me. </p>
                <p>The oncologist rang me today and he said he spoke in the MDT meeting to all the other doctors and surgeons and on looking at my CT scan they don’t think I’d have a good outcome from implants after radiotherapy and they would fail. He has therefore done an urgent referral to onco plastics to assess me for diep flap surgery with the hope of making a decision whether I can proceed with that in 2 years and if not whether I would want implant surgery and no radiotherapy. </p>

            </div>


            <div className='reply-chat'>
                <p>You need to login to reply a chat <Link to=''/>Login</p>

                <div className='reply-chat-form'>
                    <textarea placeholder='Reply chat'></textarea>
                    <div>
                        <button>Send</button>
                    </div>
                </div>
            </div>




            <div className='reply-overview'>

                <div className='reply-overview1 reply-over-border'>
                    <div className='reply-overview-c'>
                        <img src={img} alt='images'/>
                        <p>James302 replied to this post on 03 september 2025 <span>Private messaging update</span></p>
                        <p>This is great news</p>
                        <p>I know many people use this service and appreciate the privacy</p>

                        <button>Reply</button>
                    </div>
                </div>

                <div className='reply-overview1'>
                    <div className='reply-overview-c'>
                        <img src={img} alt='images'/>
                        <p>James302 replied to this post on 03 september 2025 <span>Private messaging update</span></p>
                        <p>This is great news</p>
                        <p>I know many people use this service and appreciate the privacy</p>

                        <button>Reply</button>
                    </div>
                </div>

            </div>

        </div>

        <Footer/>


    </div>
  )
}

export default PrivateUpdate