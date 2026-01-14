import React from 'react'
import SubHeader from '../Components/SubHeader'
import Header from '../Components/Header'
import Footer from '../Components/Footer'
import FundraiseList from '../Components/FundraiseList'
import ImageRow from '../Components/ImageRow'
import img from '../Assets/join.png'
import img1 from '../Assets/c-n.png'
import { Link } from 'react-router-dom'
import OnlineRecent from '../Components/OnlineRecent'

const OnlineCommunity = () => {
  return (
    <div>
        <SubHeader/>
        <Header/>
        <FundraiseList/>
        <ImageRow/>

        <div className='join-and-use'>
             <div className='join-and-use-c'>
                 <div className='join-and-use-first'>
                    <img src={img} alt='images'/>
                    <div className='join-and-use-first-txt'>
                        <div>
                            <h4>Join the BondedThruCancer Community</h4>
                            <p>The Online Community understands what it's like to have cancer. We are an online cancer forum with over 80,000 members; and they have all been there. Support is available 24 hours a day, in a safe environment.</p>
                            <Link to='/'><button>Sign up today</button></Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>


        <div className='join-and-use'>
             <div className='join-and-use-c'>
                 <div className='join-and-use-first join-use-video'>
                    <div className='join-video'>
                        <iframe
                        className='j-v'
                        height="315"
                        src="https://www.youtube.com/embed/yourVideoIdHere"
                        title="YouTube video player"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        allowFullScreen
                        ></iframe>
                    </div>
                    <div className='join-and-use-first-txt'>
                        <div>
                            <h4>How to use the Online Community</h4>
                            <p>Join us to share experiences, ask questions, or vent your emotions. Find forums about different cancer types, join conversations about the experience of having cancer, and have your questions answered by our professionals.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>


         <div className='join-and-use online-community-news'>
             <div className='join-and-use-c'>
                <h2>Online community news</h2>
                 <div className='join-and-use-first'>
                    <img src={img1} alt='images'/>
                    <div className='join-and-use-first-txt'>
                        <div>
                            <h4>Explore community news</h4>
                            <p>Stay updated with the latest stories, events, and conversations shaping our community.</p>
                            <Link to='/'><button>Visit page</button></Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <OnlineRecent/>

        <Footer/>

    </div>
  )
}

export default OnlineCommunity