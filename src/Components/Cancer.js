import React from "react";
import oldlady1 from "../Assets/oldlady (1).jpg"; // replace with your actual image paths
import olddoc from "../Assets/olddoc.jpg";
import mancam from "../Assets/mancam.png";
import blacklady from "../Assets/blacklady.png";


const CancerSupport = () => {
  return (
    <section className="cancer-support">
      <div className="support-text">
        <h2>YOU DON’T HAVE TO FACE CANCER ALONE</h2>
        <p>
          Our Virtual Buddy Volunteers connect with patients who share their<br/>
          language, faith, and life experience — offering comfort, guidance, and hope.
        </p>
      </div>

      <div className="support-gallery">
        
        <div className="c-img1">
          <img src={oldlady1} alt="images"/>
        </div>

        <div className="c-img2">
          <img src={olddoc} alt="images"/>
          <img src={mancam} alt="images"/>
          <img src={blacklady} alt="images" className="last-img"/>

        </div>
      
      </div>

      <div className="support-buttons">
        <button className="btn-outline">Connect with a patient</button>
        <button className="btn-filled">Connect with a volunteer</button>
      </div>
    </section>
  );
};

export default CancerSupport;
