import React from 'react'
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { MdArrowOutward } from "react-icons/md";
import { FaChevronRight } from "react-icons/fa";
import woman from "../Assets/woman.png";
import { FaBook } from "react-icons/fa6";

const Handbook = () => {
  return (
    <div>
      <Header />
        <div className="liny">
                      <div className="navigate">
                                  <ul className="colding">
                               <li><a href="#"> <span className="coldgreyi">Volunteering</span></a></li>
                               <FaChevronRight className='nono' />
                              
                          
                               <li><a href="#">Resources</a></li> 
                               <FaChevronRight className='nono' />
                                <li><a href="/handbook"> <span className="coldgreyi">Handbooks</span></a></li>
                                 </ul>
                          
                             
                          
                                
                                
                              
                              </div>
                              <hr />
                              </div>
                              <div className='handy'>
                                  <div className='bonded-news'>
                                            <div className='bonded-news-c'>
                                                <h1>HANDBOOKS</h1>
                                                <div className='bond-search'>
                                                    <input type='search' placeholder='search news'/>
                                                    <button>
                                                        <MdArrowOutward className='b-arr'/>
                                                    </button>
                                
                                                </div>
                                            </div>
                                
                                        </div>
                              </div>
                              <div className='mac'>
                                <div className='macmilly'>
                                  <div className='mac-image'>
                                    <img src={woman} alt="" />
                                  </div>
                                    <div className='maccy1'>
                                      <div className='book-flex'>
                                        <div className='book-icon'>
                                        <FaBook />
                                        <h6>Booklet</h6>
                                        </div>
                                        <p>14,May,2025</p>
                                      </div>
                                      <h3>Claiming benefits when you have cancer</h3>
                                      <p>An easy read booklet about claiming benefits when you have cancer. Our easy read booklets use simple language and pictures to tell you about cancer.</p>
                                      <button className='request'>Request</button>
                                      </div>
                                  </div>
                                <div className='macmilly'>
                                  <div className='mac-image'>
                                    <img src={woman} alt="" />
                                  </div>
                                    <div className='maccy1'>
                                      <div className='book-flex'>
                                        <div className='book-icon'>
                                        <FaBook />
                                        <h6>Booklet</h6>
                                        </div>
                                        <p>14,May,2025</p>
                                      </div>
                                      <h3>Claiming benefits when you have cancer</h3>
                                      <p>An easy read booklet about claiming benefits when you have cancer. Our easy read booklets use simple language and pictures to tell you about cancer.</p>
                                      <button className='request'>Request</button>
                                      </div>
                                  </div>
                                <div className='macmilly'>
                                  <div className='mac-image'>
                                    <img src={woman} alt="" />
                                  </div>
                                    <div className='maccy1'>
                                      <div className='book-flex'>
                                        <div className='book-icon'>
                                        <FaBook />
                                        <h6>Booklet</h6>
                                        </div>
                                        <p>14,May,2025</p>
                                      </div>
                                      <h3>Claiming benefits when you have cancer</h3>
                                      <p>An easy read booklet about claiming benefits when you have cancer. Our easy read booklets use simple language and pictures to tell you about cancer.</p>
                                      <button className='request'>Request</button>
                                      </div>
                                  </div>
                                </div>
                              
      <Footer />
    </div>
  )
}

export default Handbook