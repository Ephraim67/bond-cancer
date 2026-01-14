import React from 'react'
import { RiPhoneLine } from "react-icons/ri";
import { MdOutlineEmail } from "react-icons/md";
import { IoChatbubbleOutline } from "react-icons/io5";


const SubHeader = () => {
  return (
    <div className='sub-heading'>
        <div className='sub-heading-c'>
            <h3>Support Line</h3>
            <div className='support-lists'>
                <div className='support'>
                    <div>
                        <RiPhoneLine className='sub-icon'/>
                    </div>
                    <p><span>Call us free on: </span>+2289673251</p>
                </div>


                <div className='support'>
                    <div>
                        <MdOutlineEmail className='sub-icon'/>
                    </div>
                    <p><span>Email us: </span>Bondedthrucancer@gmail.com</p>
                </div>


                <div className='support'>
                    <div>
                        <IoChatbubbleOutline className='sub-icon'/>
                    </div>
                    <p><span>Chat us online</span></p>
                </div>
            </div>
        </div>
        
    </div>
  )
}

export default SubHeader