import React, { useState, useRef, useEffect } from 'react';
import { BiLogoFacebookCircle } from "react-icons/bi";
import { FcGoogle } from "react-icons/fc";
import { LiaCheckCircle } from "react-icons/lia";
import { Link } from 'react-router-dom';
// Ensure you have icons for file upload if needed (e.g., FaFilePdf from react-icons)
import { GrDocumentPdf } from "react-icons/gr";
import { PiUploadSimpleLight } from "react-icons/pi";


const Login = () => {
    const [currentStep, setCurrentStep] = useState(1);

    const handleNext = () => {
        if (currentStep < 3) {
            setCurrentStep(currentStep + 1);
        }
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 1:
                return (
                    <>
                        
                        <div className='form-inputs'>

                            <div className='login-div'>
                                 <div className='login-div-c'>
                                    <h4>Login with phone</h4>
                                    <input type='radio'/>

                                </div>

                            </div>

                                <div className='login-div'>
                                 <div className='login-div-c'>
                                    <h4>Login with phone</h4>
                                    <input type='radio'/>

                                </div>

                            </div>
                            
                            <button className='next-btn' onClick={handleNext}>Continue</button>
                            <h3>Don't have an account?</h3>
                            <Link to='/signup'><button>Sign Up</button></Link>
                        </div>
                    </>
                );

            case 2:
                // ... (Step 2 content) ...
                return (
                    <div className='form-inputs'>
                        <div className='verify'>
                            <h3>Verify Your Identity</h3>
                            <p>Enter the One-Time Password (OTP) sent to your email or phone to continue securely.</p>
                        </div>
                        <div className='last'>
                            <input type='text' placeholder='Enter OTP'/>
                        </div>

                        <button className='next-btn' onClick={() => alert('Form Submitted!')}>Login</button>
                        <h3>Don't have an account?</h3>
                        <Link to='/signup'><button>Sign Up</button></Link>
                    </div>
                );

            

            default:
                return <div>An error occurred in the form flow.</div>;
        }
    };

    return (
        <div className='signup-page'>
            <div className='signup-left'>
                {/* <img src={formimg} alt="images" /> */}
            </div>

            <div className='signup-right'>
                <div className='signup-right-c'>
                    <h4>BONDEDTHRUCANCER</h4>
                    <h5>CANCER SUPPORT</h5>
                    <h2>LOGIN</h2>


                    <div className='signup-lists'>
                        <div><BiLogoFacebookCircle className='sl-i' /><p>Sign Up with Facebook</p></div>
                        <div><FcGoogle className='sl-i' /><p>Sign Up with Google</p></div>
                    </div>
                    <div className='or-lines'><div></div><p>Or</p><div></div></div>

                    {renderStepContent()}

                </div>
            </div>
        </div>
    );
}

export default Login;