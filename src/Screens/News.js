import React from 'react'
import Header from '../Components/Header'
import AboutList from '../Components/AboutList'
import { MdArrowOutward } from "react-icons/md";
import img from '../Assets/image 9.png'
import img1 from '../Assets/news.png'
import Footer from '../Components/Footer';

const News = () => {
  return (
    <div>
        <Header/>
        <AboutList/>
        <div className='bonded-news'>
            <div className='bonded-news-c'>
                <h1>BONDEDTHRUCANCER NEWS</h1>
                <div className='bond-search'>
                    <input type='search' placeholder='search news'/>
                    <button>
                        <MdArrowOutward className='b-arr'/>
                    </button>

                </div>
            </div>

        </div>


        <div className='story latest'>
        
              <div className='latest-cards'>
                <div className='latest-card'>
                    <img src={img} alt=''/>
                    <div className='l-txt'>
                        <div className='latest-date'>
                            <button>News</button>
                            <p>14 May,2025</p>
                        </div>
                        <h3>Patient Stories & Survivor Spotlights</h3>
                        <p>Read inspiring stories from those who have faced cancer with courage and resilience. Learn from their journeys, celebrate survivorship, and discover the human side of the fight against cancer</p>
                    </div>
                </div>
        
                <div className='latest-card'>
                    <img src={img1} alt=''/>
                    <div className='l-txt'>
                        <div className='latest-date'>
                            <button>News</button>
                            <p>14 May,2025</p>
                        </div>
                        <h3>Patient Stories & Survivor Spotlights</h3>
                        <p>Read inspiring stories from those who have faced cancer with courage and resilience. Learn from their journeys, celebrate survivorship, and discover the human side of the fight against cancer</p>
                    </div>
                </div>
        
                <div className='latest-card'>
                    <img src={img} alt=''/>
                    <div className='l-txt'>
                        <div className='latest-date'>
                            <button>News</button>
                            <p>14 May,2025</p>
                        </div>
                        <h3>Patient Stories & Survivor Spotlights</h3>
                        <p>Read inspiring stories from those who have faced cancer with courage and resilience. Learn from their journeys, celebrate survivorship, and discover the human side of the fight against cancer</p>
                    </div>
                </div>
        
                <div className='latest-card'>
                    <img src={img1} alt=''/>
                    <div className='l-txt'>
                        <div className='latest-date'>
                            <button>News</button>
                            <p>14 May,2025</p>
                        </div>
                        <h3>Patient Stories & Survivor Spotlights</h3>
                        <p>Read inspiring stories from those who have faced cancer with courage and resilience. Learn from their journeys, celebrate survivorship, and discover the human side of the fight against cancer</p>
                    </div>
                </div>
        
        
                <div className='latest-card'>
                    <img src={img} alt=''/>
                    <div className='l-txt'>
                        <div className='latest-date'>
                            <button>News</button>
                            <p>14 May,2025</p>
                        </div>
                        <h3>Patient Stories & Survivor Spotlights</h3>
                        <p>Read inspiring stories from those who have faced cancer with courage and resilience. Learn from their journeys, celebrate survivorship, and discover the human side of the fight against cancer</p>
                    </div>
                </div>
        
        
                <div className='latest-card'>
                    <img src={img1} alt=''/>
                    <div className='l-txt'>
                        <div className='latest-date'>
                            <button>News</button>
                            <p>14 May,2025</p>
                        </div>
                        <h3>Patient Stories & Survivor Spotlights</h3>
                        <p>Read inspiring stories from those who have faced cancer with courage and resilience. Learn from their journeys, celebrate survivorship, and discover the human side of the fight against cancer</p>
                    </div>
                </div>
              </div>
        
        
              <div className='see'>
                <button>See more</button>
              </div>
        
            </div>

        <Footer/>
      
    </div>
  )
}

export default News
