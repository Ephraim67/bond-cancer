import React from 'react';
import '../Dashboard.css';
import { FaRegEye } from "react-icons/fa6";
import doc from '../../Assets/Ellipse 32.png'
import { IoChatboxEllipsesOutline } from "react-icons/io5";
import { MdOutlinePhoneEnabled } from "react-icons/md";
import { IoRefreshSharp } from "react-icons/io5";



const CurrentMatch = () => {
  return (
    <div className='current-match-comp'>
      <div className="current-match current-match1">
        <div className="match-header">
          <h2>Current Match</h2>
          <button className="view-details-btn">< FaRegEye/> View details</button>
        </div>
        
        <div className="doctor-info">
          <img src={doc} alt="Dr Smith Jay" className="doctor-avatar" />
          <div className="doctor-details">
            <h3>Dr Smith Jay</h3>
            <p>Oncologist</p>
          </div>
          <div className="doctor-actions">
            <button className="action-btn message-btn"><IoChatboxEllipsesOutline/></button>
            <button className="action-btn call-btn"><MdOutlinePhoneEnabled/></button>
          </div>
        </div>
        
        <div className="doctor-tags">
          <span className="tag english">🇺🇸 English</span>
          <span className="tag english">|</span>
          <span className="tag christian">✝ Christian</span>
        </div>
      </div>


    <div className="current-match">
      <div className="match-header">
        <h2>Messages</h2>
        <button className="view-details-btn">< IoRefreshSharp/> Refresh</button>
      </div>
      
      <div className="message-flex">
        <div>
          <span>
            <IoChatboxEllipsesOutline className='m-ii'/>
            <b>23</b>
          </span>
          <p>Total</p>
        </div>


        <div>
          <span>
            <IoChatboxEllipsesOutline className='m-ii'/>
            <b style={{color:'red'}}>9</b>
          </span>
          <p>Unread</p>
        </div>

        <div>
          <span>
            <IoChatboxEllipsesOutline className='m-ii'/>
            <b>14</b>
          </span>
          <p>Recent</p>
        </div>


      </div>
      
      
    </div>
  </div>
  );
};

export default CurrentMatch;