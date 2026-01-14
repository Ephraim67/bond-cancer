import React from 'react'
import img from '../Assets/Ellipse 15.png'
const OnlineRecent = () => {
  return (
    <div>
        <div className='online-recent'>
            <div className='online-recent-c'>
                <h2>Recent activities</h2>

                <h4>Today</h4>

                <img src={img} alt='images'/>

                <p><span>Joana556</span> posted in Breast CancerCommunity</p>

                <h4>Radiotherapy after Chemo</h4>

                <p>Hi everyone. </p>
                <p>So finished chemo 4 weeks ago and the treatment plan was always to do 15 sessions of radiotherapy afterwards. I am due to start next Thursday. </p>

                <button>Reply</button>

            </div>
        </div>

        <div className='online-recent online-recent2'>
            <div className='online-recent-c'>

                <img src={img} alt='images'/>

                <p><span>Joana556</span> posted in Breast CancerCommunity</p>

                <h4>Radiotherapy after Chemo</h4>

                <p>Hi everyone. </p>
                <p>So finished chemo 4 weeks ago and the treatment plan was always to do 15 sessions of radiotherapy afterwards. I am due to start next Thursday. </p>


            </div>
        </div>

        <div className='online-recent'>
            <div className='online-recent-c'>


                <img src={img} alt='images'/>

                <p><span>Joana556</span> posted in Breast CancerCommunity</p>

                <h4>Radiotherapy after Chemo</h4>

                <p>Hi everyone. </p>
                <p>So finished chemo 4 weeks ago and the treatment plan was always to do 15 sessions of radiotherapy afterwards. I am due to start next Thursday. </p>

                <button>Reply</button>

            </div>
        </div>
    </div>
  )
}

export default OnlineRecent