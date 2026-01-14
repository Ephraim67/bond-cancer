import React from 'react';
import img1 from '../Assets/Frame 2121454066.png'
import img2 from '../Assets/Frame 2121454067.png'
import img3 from '../Assets/Frame 2121454068.png'
import { Link } from 'react-router-dom';
import { LuMessageCircleQuestion } from "react-icons/lu";
import { LuCloudSnow } from "react-icons/lu";
import { LiaPeopleCarrySolid } from "react-icons/lia";
import { CiGlobe } from "react-icons/ci";



function ImageRow() {
  return (
    <div className='online-community-images'>
        <div className='online-community-images-c'>
            <h2>Welcome to Our Online Community</h2>
            <p>A safe space where BAME cancer patients, survivors, and supporters connect, share experiences, and find strength together.</p>

            <div className="image-row-container">
                
                <div className="image-wrapper">
                    <img src={img1} alt="Image1" />
                </div>
                <div className="image-wrapper">
                    <img src={img2} alt="Image2" />
                </div>
                <div className="image-wrapper">
                    <img src={img3} alt="Image3" />
                </div>
            </div>

            <div className='join-community'>
                <Link to='/'><button>Join Our Community</button></Link>
            </div>
        </div>

        <div className='join-our-community'>
            <div className='join-our-community-c'>
                <h2>Why Join Our Community?</h2>
                <div className='join-community-cards'>
                    <div className='join-community-card1'>
                        <div className='join-community-card1-c'>
                            <div>
                                <LuMessageCircleQuestion className='j-i'/>
                            </div>
                            <h4>Peer-to-peer support</h4>
                            <p>Connect with others who truly understand your journey, sharing experiences and encouragement along the way.</p>
                        </div>
                    </div>

                    <div className='join-community-card1'>
                        <div className='join-community-card1-c'>
                            <div>
                                <LuCloudSnow className='j-i'/>
                            </div>
                            <h4>Access to Virtual Buddy Volunteers</h4>
                            <p>Get matched with compassionate volunteers who provide guidance, comfort, and a listening ear whenever you need it.</p>
                        </div>
                    </div>

                    <div className='join-community-card1'>
                        <div className='join-community-card1-c'>
                            <div>
                                <LiaPeopleCarrySolid className='j-i'/>
                            </div>
                            <h4>Safe, inclusive conversations</h4>
                            <p>Join open discussions in a welcoming space where every voice is respected, valued, and supported.</p>
                        </div>
                    </div>

                    <div className='join-community-card1'>
                        <div className='join-community-card1-c'>
                            <div>
                                <CiGlobe className='j-i'/>
                            </div>
                            <h4>Resources in multiple languages</h4>
                            <p>Explore helpful tools and information available in different languages, making support more accessible to everyone.</p>
                        </div>
                    </div>

                </div>
            </div>
        </div>


    </div>
  );
}

export default ImageRow;