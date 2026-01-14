import React from "react";
import Partnerdetails from "../Stylingfiles/PartnerDetails.css";
import detailspic from "../Assets/detailspic.png";
import cardfactory from "../Assets/cardfactory.png";
import Header from "../Components/Header";
import Breadcrumb from "../Components/Breadcrumb";
import Footer from "../Components/Footer";
// import cardfactory from "../Assets/cardfactory.png";

const PartnerDetails = () => {
  return (
    <div>
        <Header/>
        <Breadcrumb/>
        
    <div className="partdetails">

    <div className="partner-details-container">

      {/* Top Banner */}
      <div className="partner-banner">
        <img src={detailspic} alt="Cardfactory Banner" />
      </div>

      {/* Title Section */}
      <div className="partner-info-section">
        <h2>OUR PARTNERSHIP WITH CARDFACTORY</h2>
        <p>
          Find out about how Cardfactory is helping make better cancer care accessible for 
          everyone by providing cancer support in communities across the Globe.
        </p>
      </div>

      {/* Facts Section */}
      <div className="partner-facts-card">

        {/* Left Logo Box */}
        <div className="facts-logo-box">
          <img src={cardfactory} alt="Cardfactory Logo" />
        </div>

        {/* Right Facts Text */}
        <div className="facts-text-box">
          <h3>Key Facts</h3>

          <ul>
            <li>Partners since 2010</li>
            <li>Over $20M raised</li>
            <li>
              Offers cancer information, beauty advice and eye care support services.
            </li>
          </ul>
        </div>
      </div>
      </div>

    </div>
     <div className="breadpart">
        <h4>Our partnership</h4>
        <p> Being told ‘you have cancer’ can affect so much more than just your health – it can affect the way you think<br/> 
        and feel about yourself. Cardfactory and BondedThrucancer have joined together to provide cancer support in <br />your community from the moment you are diagnosed, through treatment and beyond.
        BondedThruCancer’s experience in supporting people living with cancer, combined with Cardfactory expertise <br />in delivering healthcare, eyecare and beauty information and advice, allows us to provide accessible cancer <br />information and support together through our:</p>
        <li><a href="">Cardfactory BondedThruCancer Information Supports</a></li>
        <p>For more about partnerships,visit our <a href="/">help page </a> for more informations</p>


    </div>
    <Footer/>
    </div>
  );
};

export default PartnerDetails;
