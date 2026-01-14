import React, { useState } from 'react';
  import img from '../Assets/ff.png'
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import { Link } from 'react-router-dom';
import { MdKeyboardArrowRight } from 'react-icons/md';


export default function DonationPage() {
  const [selectedOption, setSelectedOption] = useState('single');

  const styles = `
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', sans-serif;
    }

    .donation-container {
      background-color: #f5f5f0;
    }

    .hero-section {
      background-color: #f5f5f0;
      padding: 40px 20px;
    }

    .content-wrapper {
      width:95%;
      // max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 60px;
      align-items: center;
    }

    .text-content {
      padding-right: 20px;
    }

    .main-heading {
      font-size: 40px;
      font-weight: 800;
      line-height: 55px;
      color: #1a1a1a;
      margin-bottom: 20px;
    }

    .subheading {
      font-size: 17px;
      line-height: 1.6;
      color: #4a4a4a;
    }

    .image-content {
      position: relative;
    }

    .hero-image {
      width: 100%;
      height: auto;
      border-radius: 12px;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
    }

    .donation-section {
      background-color:#fff;
      width: 100%;
      margin: 0 auto;
      padding: 80px 20px;
      text-align: center;
    }

    .donation-heading {
      font-size: 32px;
      font-weight: 700;
      color: #1a1a1a;
      margin-bottom: 50px;
    }

    .donation-options {
      width:95%;
      margin:auto;
      display: flex;
      justify-content:space-between;
      margin-bottom: 40px;
    }

    .donation-card {
      width:48%;
      background: white;
      border-left: 6px solid #e5e5e5;
      border-radius: 12px;
      cursor: pointer;
      transition: all 0.3s ease;
      text-align: left;
      position: relative;
      box-shadow: 0px 0px 4px 0px #4747473D;

    }

    .donation-card:hover {
      border-left-color: #0ea5e9;
      box-shadow: 0 4px 20px rgba(14, 165, 233, 0.1);
    }

    .donation-card.selected {
      border-left-color: #0ea5e9;
      background-color: #f0f9ff;
    }

    .card-header {
      display: flex;
      gap: 20px;
      margin-bottom: 15px;
    }

    .icon-wrapper {
      flex-shrink: 0;
      width: 50px;
      height: 50px;
      background: #0ea5e9;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
    }

    .card-title h3 {
      font-size: 18px;
      font-weight: 700;
      color: #1a1a1a;
      margin-bottom: 8px;
    }

    .card-title p {
      font-size: 14px;
      line-height: 1.5;
      color: #6b6b6b;
    }

    .donation-card input[type="radio"] {
      position: absolute;
      top: 25px;
      right: 25px;
      width: 20px;
      height: 20px;
      cursor: pointer;
      accent-color: #0ea5e9;
    }

    .next-button {
      background: #0ea5e9;
      color: white;
      border: none;
      padding: 16px 60px;
      font-size: 16px;
      font-weight: 600;
      border-radius: 8px;
      cursor: pointer;
      transition: background 0.3s ease;
      margin-bottom: 30px;
    }

    .next-button:hover {
      background: #0284c7;
    }

    .help-text {
      font-size: 14px;
      color: #6b6b6b;
    }

    .support-link {
      color: #0ea5e9;
      text-decoration: none;
      font-weight: 600;
    }

    .support-link:hover {
      text-decoration: underline;
    }

    @media (max-width: 968px) {
      .content-wrapper {
        grid-template-columns: 1fr;
        gap: 40px;
      }

      .main-heading {
        font-size: 36px;
      }

      .donation-options {
        grid-template-columns: 1fr;
      }
    }

    @media (max-width: 750px){
      .donation-options {
        flex-direction:column;
        gap:20px;
      }
        .donation-card{
        width:100%;
      }
    }


    @media (max-width: 640px) {
      .hero-section {
        padding: 40px 15px;
      }

      .main-heading {
        font-size: 28px;
        line-height:38px;
      }

      .donation-heading {
        font-size: 24px;
      }

      .donation-section {
        padding: 50px 15px;
      }

      .donation-card {
        padding: 20px;
      }

      .card-header {
        flex-direction: column;
        gap: 15px;
      }

      .next-button {
        width: 100%;
        padding: 16px 20px;
      }
    }
  `;

  return (
    <>
      <Header/>
      <div className='resource-direction'>
        <div className='resource-direction-c'>
          <div>
            <Link to='/'>Resources </Link>
            <MdKeyboardArrowRight />
            <p>Donation</p>
          </div>
          <button>Share Story</button>
        </div>
        
      </div>
      <style>{styles}</style>
      <div className="donation-container">
        <div className="hero-section">
          <div className="content-wrapper">
            <div className="text-content">
              <h1 className="main-heading">
                YOUR GIFT BRINGS HOPE TO BAME CANCER PATIENTS
              </h1>
              <p className="subheading">
                Every donation helps us provide support, resources, and community care where it's needed most.
              </p>
            </div>
            <div className="image-content">
              <img 
                src={img} 
                alt="Cancer patient receiving care"
                className="hero-image"
              />
            </div>
          </div>
        </div>

        <div className="donation-section">
          <h2 className="donation-heading">How do you want to donate?</h2>
          
          <div className="donation-options">
            <div 
              className={`donation-card ${selectedOption === 'single' ? 'selected' : ''}`}
              onClick={() => setSelectedOption('single')}
            >
              <div className="card-header">
                <div className="icon-wrapper">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div className="card-title">
                  <h3>Make a single donation</h3>
                  <p>You can make a one-off donation today, as an individual or on behalf of an organization.</p>
                </div>
              </div>
              <input 
                type="radio" 
                name="donation-type" 
                checked={selectedOption === 'single'}
                onChange={() => setSelectedOption('single')}
              />
            </div>

            <div 
              className={`donation-card ${selectedOption === 'monthly' ? 'selected' : ''}`}
              onClick={() => setSelectedOption('monthly')}
            >
              <div className="card-header">
                <div className="icon-wrapper">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
                    <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </div>
                <div className="card-title">
                  <h3>Make a monthly donation</h3>
                  <p>An even-helpful, impactful donation either monthly or annually by setting up a Direct Debit.</p>
                </div>
              </div>
              <input 
                type="radio" 
                name="donation-type" 
                checked={selectedOption === 'monthly'}
                onChange={() => setSelectedOption('monthly')}
              />
            </div>
          </div>

          <button className="next-button">Next</button>

          <p className="help-text">
            Can't find a way of your choice to donate? Contact our{' '}
            <a href="#" className="support-link">support team</a> to get a plan that suit you
          </p>
        </div>
      </div>

      <Footer/>
    </>
  );
}