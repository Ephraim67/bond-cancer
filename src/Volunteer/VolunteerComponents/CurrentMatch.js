import React from 'react';
import { FaRegEye } from "react-icons/fa6";
import { IoChatboxEllipsesOutline } from "react-icons/io5";
import { MdOutlineDateRange } from "react-icons/md";
import { IoRefreshSharp } from "react-icons/io5";
import { LuSquarePlus } from "react-icons/lu";



const CurrentMatch = () => {
  return (
    <div className='current-match-comp'>
      <div className="current-match current-match1">
        <div className="match-header">
          <h2>Assigned Patient</h2>
          <button className="view-details-btn">< FaRegEye/> View details</button>
        </div>
        
        <div className="patient-no">
          <div className='plus-no'>
            <div>
                <LuSquarePlus className='pn-ii'/>
               
            </div>
             <p>3</p>
          </div>


          <div className='date-flex'>
            <MdOutlineDateRange className='df-ii'/>
            <p>18/August/2025</p>
          </div>
         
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