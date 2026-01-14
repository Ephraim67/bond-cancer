import React, {useState} from 'react'
import Header from "../Components/Header"
import { FaChevronRight } from "react-icons/fa";
import { IoHeartOutline } from "react-icons/io5";
import "../Stylingfiles/Donor.css";
import Footer from "../Components/Footer"


const Donatetwo = () => {
    const [selectedAmount, setSelectedAmount] = useState(null);
    const [manualAmount, setManualAmount] = useState("");

    const presetAmounts = [10, 20, 30, 40];

    // State for the "in memory" radio button
    const [donatingInMemory, setDonatingInMemory] = useState('No');

    // Data for the donation options
    const donationOptions = [
        {
            id: 1,
            amount: '$20 a month for a year',
            description: 'could pay a BondedThruCancer support worker to support someone living with cancer for more than a week',
        },
        {
            id: 2,
            amount: '$20 a month for a year',
            description: 'could pay a BondedThruCancer support worker to support someone living with cancer for more than a week',
        },
        {
            id: 3,
            amount: '$40 a month for a year',
            description: 'could pay for fresh bedding for 4 people dealing with nausea and physical impacts of cancer treatment.',
        },
        {
            id: 4,
            amount: '$100 a month for a year',
            description: 'could pay for a Macmillan support worker to support someone living with cancer for more than a week.',
        },

    ]
  return (
    <div className=''>
      <Header />
      <div className="breadcrumb-container">
              <ul className="cardrowy">
           <li><a href="#"> <span className="crumb">Resources</span></a></li>
      
           <li><a href="#"><FaChevronRight className="crumb-icon" /></a></li> 
      
          
      
            <li><a href="#"><span className="crumb activ">Donation</span></a></li>
            </ul>
          </div> 
          <hr />
           <div className="donation-wrapper">

      <h2 className="donation-title">YOUR DONATION</h2>
      <p className="donation-subtext">
        Thank you for your kindness. Your support means we can be available for more people living with cancer.
      </p>

      {/* --- Steps Section --- */}
      <div className="steps-container">
        {[1,2,3].map((step, index) => (
          <div key={index} className="step-item">
            <div className={`step-circle ${step === 1 ? "active-step" : ""}`}>
              {step}
            </div>
            <p className="step-label">
              {step === 1 ? "Donation amount" : step === 2 ? "Your details" : "Payment"}
            </p>
          </div>
        ))}
      </div>

      {/* --- Donation Amount Section --- */}
      <h3 className="donation-question">
        How much would you like to donate?
      </h3>

      <p className="donation-select-text">
        Select an amount from below or enter it manually
      </p>

      <div className="amount-button-group">
        {presetAmounts.map((amt) => (
          <button
            key={amt}
            className={`amount-btn ${selectedAmount === amt ? "active" : ""}`}
            onClick={() => {
              setSelectedAmount(amt);
              setManualAmount(""); 
            }}
          >
            ${amt}
          </button>
        ))}
      </div>

      {/* --- Manual Input --- */}
      <p className="manual-text">Enter amount manually</p>

      <input
        type="number"
        className="manual-input"
        placeholder="$ 0"
        value={manualAmount}
        onChange={(e) => {
          setManualAmount(e.target.value);
          setSelectedAmount(null);
        }}
      />
    </div> 


<div className="donation-contain">
            <h2 className="section-title">Why donate?</h2>

            {/* Donation Options Flex Container */}
            <div className="donation-options-flex">
                {donationOptions.map((option) => (
                    <div key={option.id} className="donation-card">
                        <div className="heart-icon-wrapper">
                            <IoHeartOutline className="heart-icon" /> {/* 👈 Using the outlined icon */}
                        </div>
                        <p className="donation-text">
                            <strong>{option.amount}</strong> {option.description}
                        </p>
                    </div>
                ))}
            </div>

          

            {/* In Memory Section */}
            <h2 className="section-title">Are you donating in memory of someone?</h2>
            <div className="radio-group">
                <label className="radio-label">
                    <input
                        type="radio"
                        value="No"
                        checked={donatingInMemory === 'No'}
                        onChange={(e) => setDonatingInMemory(e.target.value)}
                        name="inMemory"
                    />
                    No
                </label>
                <label className="radio-label">
                    <input
                        type="radio"
                        value="Yes"
                        checked={donatingInMemory === 'Yes'}
                        onChange={(e) => setDonatingInMemory(e.target.value)}
                        name="inMemory"
                    />
                    Yes
                </label>
            </div>

            {/* Buttons */}
            <div className="button-group">
                <button className="button primary-button">
                    Proceed to add your details
                </button>
                <button className="button secondary-button">
                    Back
                </button>
            </div>
        </div>


        <Footer />

    </div>
  )
}

export default Donatetwo