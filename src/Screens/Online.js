import React from 'react'

import "../Stylingfiles/Onlinestyle.css";
import { useState } from 'react';
import Header from "../Components/Header"
import { FaChevronRight } from "react-icons/fa";
import smallface from "../Assets/smallface.jpg";
import Footer from "../Components/Footer";
import message from "../Assets/message.svg"
import eyes from "../Assets/eyes.svg";
import bell from "../Assets/bell.svg"

const Online = () => {
   
  return (
    <div className='online'> 
        <Header />
        <div className='mininav'>
            <ul className='newi'>
                <li><a href='#'>News</a></li>
                <li><a href='#'>Help</a></li>
            </ul>
        </div>
        <div className="linon">
          <div className="navvy2">
                      <ul className="cold">
                   <li><a href="#"> <span className="coldgrey">Community </span></a></li>
              
                   <li><a href="#"><FaChevronRight className="crumb-icon" />Cancer Community</a></li> 
                     </ul>
              
                    <button><a href=""><span className="onbutton">Nominate new Story</span></a></button>
              
                    
                    
                  
                  </div>
                  </div>
<div className="post-container">
<h1 className="post-title">RADIOTHERAPY AFTER CHEMO</h1>


<div className="post-header">
<div className="avatar"><img src={smallface} /></div>
<div>
<p className="author-name">Joana556</p>
</div>
<div>
<p className="post-time">3 months ago</p>
</div>
</div>


<div className="post-stats">
<span><img src={message} /> 23 replies</span>
<span><img src={bell} />1k subscribers</span>
<span><import src={eyes} />👁️ 300 views</span>
</div>


<div className="post-content">
<p>
Hi everyone,<br /><br />
So finished chemo 4 weeks ago and the treatment plan was always to do 15
sessions of radiotherapy afterwards. I am due to start next Thursday.
</p>


<p>
At my last oncology appointment I raised the question about
reconstruction (I had a mastectomy). My surgeon at the time said to
bear in mind that if I had radiotherapy then I would not be able to
have implant reconstruction (they think I can’t have diep flap
reconstruction as I'm very slim). I did a lot of research and found
that some people have a tissue expander put in before radiotherapy
then after radiotherapy that is removed and a proper implant put in. I
mentioned that to the oncologist (as no one had mentioned tissue
expanders to me before) and he said he would take it to the board and
get back to me.
</p>


<p>
The oncologist rang me today and he said he spoke in the MDT meeting
to all the other doctors and surgeons and on looking at my CT scan they
don’t think I'd have a good outcome from implants after radiotherapy
and they would fail. He has therefore done an urgent referral to onco
plastics to assess me for diep flap surgery with the hope of making a
decision whether I can proceed with that in 2 years and if not whether
I would want implant surgery and no radiotherapy.
</p>
</div>


<div className="login-section">
<p>You need to login to reply a chat <a href="#">Login</a></p>
<textarea className="reply-box" placeholder="Reply chat"></textarea>
<button className="logn">Login</button>
</div>
</div>
<br />

<Footer />
    </div>
  )
}

export default Online