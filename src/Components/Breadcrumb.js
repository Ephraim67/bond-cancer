import React from "react";
import  "../Stylingfiles/Breadcrumb.css"
import { FaChevronRight } from "react-icons/fa";

const Breadcrumb = () => {
  return (
    <div>
    <div className="breadcrumb-container">
        <ul className="cardrow">
     <li><a href="/about"> <span className="crumb">About Us</span></a></li>

     <li><a href="#"><FaChevronRight className="crumb-icon" /></a></li> 

      <li><a href="/partners"><span className="crumb">Our partners</span></a></li>

      <li><a href="#"><FaChevronRight className="crumb-icon" /></a></li> 

      <li><a href="/PartnerDetails"><span className="crumb activ">Cardfactory</span></a></li>
      </ul>
    </div>
   
    </div>
  );
};

export default Breadcrumb;
