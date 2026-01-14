import React from "react";
import Header from "../Components/Header"
import SubHeader from "../Components/SubHeader"
import Join from "../Components/Join"
import ActiveRoutines from "../Components/ActiveRoutines";
import fundao from "../Assets/fundao.jpg"; // Adjust the path as needed
import Faq from "../Components/Faq"
import Footer from "../Components/Footer";
import ChatWidget from "../Components/ChatWidget";
import FundraiseList from "../Components/FundraiseList";

const Fundraise = () => {
  return (
    <div>
    <SubHeader />
    <Header />
    <FundraiseList/>
    <ChatWidget/>
   
    <div className="fundraiser-container">
      <div className="fundraiser-image">
      <img src={fundao} alt="Star of the Month" />
      </div>

      <div className="fundraiser-content">
        <h1>
          HELP US FIGHT CANCER - START YOUR FUNDRAISER TODAY
        </h1>
        <p>
          Every fundraiser brings hope, support, and resources to those affected
          by cancer. By starting your campaign, you can make a real difference—
          help fund groundbreaking research, provide care for patients, and
          empower families.
        </p>
        <div className="fundraiser-buttons">
          <button className="btn learn-more">Learn More</button>
          <button className="btn start-fundraising">Start Fundraising</button>
        </div>
      </div>
    </div>
    <Join />
    <ActiveRoutines />
    <Faq />
    <Footer />
    </div>
  );
};

export default Fundraise;
