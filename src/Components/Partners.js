import React from "react";
import part1 from "../Assets/part1.png";
import part2 from "../Assets/part2.png";
import part3 from "../Assets/part3.png";
import part4 from "../Assets/part4.png";


const Partners = () => {
  return (
    <section className="partners-section">
      <h2>WE CAN’T GO THIS FAR WITHOUT GREAT PARTNER</h2>

      <div className="partners-grid">
        <div className="partner-card">
          <div className="partner-icon">
            <img src={part3} alt="partners-logo" />
          </div>
        </div>
        <div className="partner-card">
          <div className="partner-icon">
            <img src={part4} alt="partners-logo" />
          </div>
        </div>
        <div className="partner-card">
          <div className="partner-icon">
            <img src={part1} alt="partners-logo" />
          </div>
        </div>
        <div className="partner-card">
          <div className="partner-icon">
            <img src={part2} alt="partners-logo" />
          </div>
        </div>
      </div>

      <button className="partner-btn">Become Our Partner</button>
    </section>
  );
};

export default Partners;
