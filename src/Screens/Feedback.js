import React from 'react';
import  "../Stylingfiles/Breadcrumb.css"
import { FaChevronRight } from "react-icons/fa";
import Footer from "../Components/Footer";
import Header from "../Components/Header";
import { useState } from "react";
import "../Stylingfiles/FeedbackSection.css";

const Feedback = () => {
  const [recommend, setRecommend] = useState("yes");
  const [rating, setRating] = useState(0);
  const [feeling, setFeeling] = useState(null);

  return (
    <div>
      <Header />
         <div>
          <div className="breadcrumb-container">
              <ul className="cardrow">
           <li><a href="#"> <span className="crumb">About Us</span></a></li>
      
           <li><a href="#"><FaChevronRight className="crumb-icon" /></a></li> 
      
            <li><a href=""><span className="crumb">Our partners</span></a></li>
      
            <li><a href="#"><FaChevronRight className="crumb-icon" /></a></li> 
      
            <li><a href="#"><span className="crumb activ">Feedback</span></a></li>
            </ul>
          </div>
         
          </div>
      <div className="feedback-container">
        <div className="field-group">
          <label className="label">What did you like most?</label>
          <textarea className="textarea" rows={3}></textarea>
        </div>

        <div className="field-group">
          <label className="label">What can we improve?</label>
          <textarea className="textarea" rows={3}></textarea>
        </div>

        <div className="field-group">
          <label className="label">Would you recommend us to others?</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="recommend"
                checked={recommend === "no"}
                className='nopp'
                onChange={() => setRecommend("no")}
              />
              No
            </label>
            <label>
              <input
                type="radio"
                name="recommend"
                className='nopp'
                checked={recommend === "yes"}
                onChange={() => setRecommend("yes")}
              />
              Yes
            </label>
          </div>
        </div>

        <div>
          <h3 className="section-title">Overall Experience</h3>
          <div className="grid-box">

            <div className="card">
              <h4 className="card-title">Rate Our App!</h4>
              <p className="card-sub">Help us improve our tool to best suit your needs by rating us here!</p>
              <div className="star-row">
                {[1,2,3,4,5].map((star) => (
                  <span
                    key={star}
                    className={star <= rating ? "star active" : "star"}
                    onClick={() => setRating(star)}
                  >
                    {star <= rating ? "⭐" : "☆"}
                  </span>
                ))}
              </div>
            </div>

            <div className="card">
              <h4 className="card-title">What's your feeling so far?</h4>
              <p className="card-sub">We'd love to know!</p>
              <div className="emoji-row">
                {["😡","😞","😐","😊","😍"].map((f, idx) => (
                  <span
                    key={idx}
                    className={feeling === f ? "emoji active-emoji" : "emoji"}
                    onClick={() => setFeeling(f)}
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="checkbox-row">
          <input type="checkbox" />
          <span>I agree that my feedback may be used (anonymously) for improvement and testimonials.</span>
        </div>

        <div className="buttons-row">
          <button className="btn cancel">Cancel</button>
          <button className="btn submit">Submit feedback</button>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Feedback;

