import React, { useState, useRef, useEffect } from 'react';
import { BiLogoFacebookCircle } from "react-icons/bi";
import { FcGoogle } from "react-icons/fc";
import { LiaCheckCircle } from "react-icons/lia";
import { Link } from 'react-router-dom';
// Ensure you have icons for file upload if needed (e.g., FaFilePdf from react-icons)
import { GrDocumentPdf } from "react-icons/gr";
import { PiUploadSimpleLight } from "react-icons/pi";


// --- API Endpoints ---
const REST_COUNTRIES_URL = "https://restcountries.com/v3.1/all?fields=name"; 
const COUNTRIES_NOW_STATE_URL = "https://countriesnow.space/api/v0.1/countries/states";
const COUNTRIES_NOW_CITY_URL = "https://countriesnow.space/api/v0.1/countries/state/cities";

const Signup = () => {
    const [currentStep, setCurrentStep] = useState(1);

    const [countries, setCountries] = useState([]);
    const [states, setStates] = useState([]);
    const [lgas, setLgas] = useState([]);

    const [selectedCountry, setSelectedCountry] = useState("");
    const [selectedState, setSelectedState] = useState("");
    
    // --- NEW STATE FOR FILES ---
    const [utilityBill, setUtilityBill] = useState(null);
    const [passport, setPassport] = useState(null);
    const [governmentID, setGovernmentID] = useState(null);

    // --- REFS FOR HIDDEN FILE INPUTS ---
    const billRef = useRef(null);
    const passportRef = useRef(null);
    const idRef = useRef(null);


    // --- File Handler Functions ---

    // 1. Function to trigger the hidden file input when the card is clicked
    const handleUploadClick = (ref) => {
        ref.current.click();
    };

    // 2. Function to handle file selection and update the component state
    const handleFileChange = (event, setter) => {
        const file = event.target.files[0];
        if (file) {
            setter(file);
        }
    };
    // -----------------------------


    // --- Existing API Fetch Logic (Kept for context, unchanged) ---
    useEffect(() => {
        fetch(REST_COUNTRIES_URL)
            .then(res => res.json())
            .then(data => {
                const countryNames = data
                    .map(c => c.name.common)
                    .sort((a, b) => a.localeCompare(b));
                
                setCountries(countryNames);
            })
            .catch(err => console.log("Error fetching countries:", err));
    }, []);

    useEffect(() => {
        // ... (Logic for fetching states when country changes) ...
        if (selectedCountry) {
            fetch(COUNTRIES_NOW_STATE_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ country: selectedCountry })
            })
            .then(res => res.json())
            .then(data => {
                if (data.error === false && data.data && data.data.states) {
                    setStates(data.data.states.map(s => s.name));
                } else {
                    setStates([]);
                }
                setLgas([]);
            })
            .catch(err => {
                console.log("Error fetching states:", err);
                setStates([]);
            });
        }
    }, [selectedCountry]);

    const handleStateChange = (e) => {
        // ... (Logic for fetching LGAs/Cities when state changes) ...
        const stateName = e.target.value;
        setSelectedState(stateName);
        setLgas([]); 

        if (!selectedCountry || !stateName) return;

        fetch(COUNTRIES_NOW_CITY_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ country: selectedCountry, state: stateName })
        })
        .then(res => res.json())
        .then(data => {
            if (data.error === false && Array.isArray(data.data)) {
                setLgas(data.data.sort()); 
            } else {
                setLgas([]);
            }
        })
        .catch(err => {
            console.log("Error fetching LGAs/Cities:", err);
            setLgas([]);
        });
    };
    // -----------------------------------------------------------------


    const handleNext = () => {
        if (currentStep < 3) {
            setCurrentStep(currentStep + 1);
        }
    };
    
    // --- Helper Component for File Upload Card ---
    const FileUploadCard = ({ title, file, handleRef, fileSetter }) => (
        <div className='file-upload-card' onClick={() => handleUploadClick(handleRef)}>
            {/* Hidden Input: This is the element that actually selects the file */}
            <input 
                type="file" 
                ref={handleRef} 
                onChange={(e) => handleFileChange(e, fileSetter)}
                accept=".pdf, .jpg, .jpeg, .png"
                style={{ display: 'none' }} // Hide the actual input element
            />

            <div className='file-info'>
                {/* Assuming FaFilePdf is used for generic file icon */}
                <GrDocumentPdf size={24} style={{ color: '#222' }} /> 
                <div className='file-details'>
                    <p className='file-title'>{title} (pdf, jpg, jpeg, png) 2MB Max</p>
                    <p className='file-status'>
                        {file ? 
                            <span style={{color: 'green'}}>File Uploaded: {file.name}</span> : 
                            "0 KB of 2MB • Uploading..."
                        }
                    </p>
                </div>
            </div>
            <button className='upload-btn'><PiUploadSimpleLight /> {file ? 'Change' : 'Upload'}</button>
        </div>
    );
    // ---------------------------------------------


    // Helper function to render the content for each step
    const renderStepContent = () => {
        switch (currentStep) {
            case 1:
                // ... (Step 1 content) ...
                return (
                    <>
                        {/* ... (Existing Step 1 Content) ... */}
                        
                        <div className='form-inputs'>
                            <div><label>First Name</label><input type='text' /></div>
                            <div><label>Last Name</label><input type='text' /></div>
                            <div><label>Other Names</label><input type='text' /></div>
                            <div><label>Email Address</label><input type='email' /></div>
                            <div>
                                <label>Gender</label>
                                <select><option value="">Select gender</option><option value="female">Female</option><option value="male">Male</option></select>
                            </div>
                            <div><label>Phone Number</label><input type='tel' /></div>
                            <div className='last'><label>Date of Birth</label><input type='date' /></div>
                            <button className='next-btn' onClick={handleNext}>Next</button>
                            <h3>Already have an account?</h3>
                            <Link to='/login'><button>Login</button></Link>
                        </div>
                    </>
                );

            case 2:
                // ... (Step 2 content) ...
                return (
                    <div className='form-inputs'>
                        <div><label>Language</label><select><option value="">Select language</option></select></div>
                        <div><label>Religion</label><select><option value="">Select religion</option></select></div>
                        
                        <div>
                            <label>Country</label>
                            <select
                                value={selectedCountry}
                                onChange={(e) => {
                                    setSelectedCountry(e.target.value);
                                    setSelectedState("");
                                }}
                                disabled={countries.length === 0}
                            >
                                <option value="">{countries.length === 0 ? "Loading countries..." : "Select country"}</option>
                                {countries.map((country) => (
                                    <option key={country} value={country}>{country}</option>
                                ))}
                            </select>
                        </div>

                        {selectedCountry && (
                            <div>
                                <label>State/Region</label>
                                <select 
                                    value={selectedState} 
                                    onChange={handleStateChange}
                                    disabled={states.length === 0}
                                >
                                    <option value="">{states.length === 0 ? "Loading states..." : "Select state"}</option>
                                    {states.map((state) => (
                                        <option key={state} value={state}>{state}</option>
                                    ))}
                                </select>
                            </div>
                        )}

                        {selectedState && (
                            <div className="last">
                                <label>LGA / City</label>
                                <select disabled={lgas.length === 0}>
                                    <option value="">
                                        {lgas.length === 0 ? "Loading cities..." : "Select City/LGA"}
                                    </option>
                                    {lgas.map((lga) => (
                                        <option key={lga} value={lga}>{lga}</option>
                                    ))}
                                </select>
                            </div>
                        )}

                        <button className='next-btn' onClick={handleNext}>Next</button>
                        <h3>Already have an account?</h3>
                        <Link to='/login'><button>Login</button></Link>
                    </div>
                );

            case 3:
                return (
                    // --- STEP 3: FILE UPLOAD CONTENT ---
                    <div className='form-inputs file-upload-section'>
                        
                   
                        {/* <div className='or-lines'><div></div><p>Or</p><div></div></div> */}

                        {/* File Upload Cards */}
                        <FileUploadCard 
                            title="Utility bill" 
                            file={utilityBill} 
                            handleRef={billRef} 
                            fileSetter={setUtilityBill}
                        />
                        
                        <FileUploadCard 
                            title="Passport" 
                            file={passport} 
                            handleRef={passportRef} 
                            fileSetter={setPassport}
                        />

                        <FileUploadCard 
                            title="Government ID" 
                            file={governmentID} 
                            handleRef={idRef} 
                            fileSetter={setGovernmentID}
                        />
                        
                        {/* The final button */}
                        <button className='next-btn' onClick={() => alert('Form Submitted!')}>
                            Create Account
                        </button>
                        
                        <h3>Already have an account?</h3>
                        <Link to='/login'><button>Sign In</button></Link>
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
                    <h2>CREATE YOUR ACCOUNT</h2>

                    <div className='form-steps'>
                        {/* Step Indicators */}
                        <div className='step1'>
                            <div className={`step-line-circle ${currentStep >= 1 ? 'step-line-circle-active' : ''}`}>
                                {currentStep > 1 ? <LiaCheckCircle className='check-icon' /> : 1}
                            </div>
                            <p>Personal</p>
                        </div>
                        <div className={`steps-line ${currentStep > 1 ? 'steps-line-active' : ''}`}></div>
                        <div className='step1'>
                            <div className={`step-line-circle step-line-circle2 ${currentStep >= 2 ? 'step-line-circle-active2' : ''}`}>
                                {currentStep > 2 ? <LiaCheckCircle className='check-icon' /> : 2}
                            </div>
                            <p>National</p>
                        </div>
                        <div className={`steps-line ${currentStep > 2 ? 'steps-line-active' : ''}`}></div>
                        <div className='step1'>
                            <div className={`step-line-circle step-line-circle3 ${currentStep >= 3 ? 'step-line-circle-active3' : ''}`}>
                                {currentStep > 3 ? <LiaCheckCircle className='check-icon' /> : 3}
                            </div>
                            <p>Confidential</p>
                        </div>


                    </div>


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

export default Signup;