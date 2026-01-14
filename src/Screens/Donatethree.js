import React from 'react'
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import Header from "../Components/Header";
import { FaChevronRight } from "react-icons/fa";
import PersonalInformationForm from "../Components/PersonalInformationForm"
import KeepInTouch from '../Components/KeepInTouch';
import Footer from "../Components/Footer";

const Donatethree = ({ currentStep = 2 })  => {
  
    const steps = [
        { id: 1, label: 'Donation amount', icon: <IoMdCheckmarkCircleOutline className="step-icon" /> },
        { id: 2, label: 'Your details' },
        { id: 3, label: 'Payment' },
    ];

  return (
    <div>
        <Header />
        <div className="tochange">
         <div className="breadcrumb-container">
                      <ul className="cardrowy">
                   <li><a href="#"> <span className="crumb">Resources</span></a></li>
              
                   <li><a href="#"><FaChevronRight className="crumb-icon" /></a></li> 
              
                  
              
                    <li><a href="#"><span className="crumb activ">Donation</span></a></li>
                    </ul>
                  </div> 
                  <hr />
        <div className="stepper-container">
            <h1 className="mainy-title">YOUR DONATION</h1>

            <p className="confirmation-text">
                Thank you for setting up a regular payment of $30 monthly. Your support means we can be available for more people living with cancer.
            </p>

            <div className="progress-stepper">
                {steps.map((step, index) => (
                    <React.Fragment key={step.id}>
                        <div className={`step-wrapper ${step.id < currentStep ? 'completed' : ''} ${step.id === currentStep ? 'current' : ''}`}>
                            <div className="step-circle">
                                {step.id < currentStep ? (
                                    // Use an icon for completed steps (Step 1)
                                    step.icon
                                ) : (
                                    // Use the step number for current and future steps (Steps 2 and 3)
                                    step.id
                                )}
                            </div>
                            <span className="step-label">{step.label}</span>
                        </div>

                        {/* Line connector. Don't show a connector after the last step */}
                        {index < steps.length - 1 && (
                            <div className={`connector ${step.id < currentStep ? 'completed-connector' : ''}`}></div>
                        )}
                    </React.Fragment>
                ))}
            </div>
        </div>
        </div>

        <PersonalInformationForm />
        <KeepInTouch />
        <Footer />


    </div>
  )
}

export default Donatethree