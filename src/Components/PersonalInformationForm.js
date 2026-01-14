import React from 'react';
import '../Stylingfiles/PersonalInformationForm.css';

const PersonalInformationForm = () => {
    return (
        <div className="tobewhite">
        <div className="personal-info-container">
            <h1 className="main-title">Personal informations</h1>

            {/* Age and Gender Section */}
            <h2 className="section-subtitle">Age grade</h2>
            <div className="form-row">
                <div className="form-field">
                    <label>Please confirm your age</label>
                    <select className="input-select" defaultValue="">
                        <option value="" disabled>Select here</option>
                        {/* Add age options here */}
                    </select>
                </div>
                <div className="form-field">
                    <label>Your gender</label>
                    <select className="input-select" defaultValue="">
                        <option value="" disabled>Select here</option>
                        {/* Add gender options here */}
                    </select>
                </div>
            </div>

            {/* Billing Details Section */}
            <h2 className="section-subtitle">Your billing details</h2>
            <div className="form-row">
                <div className="form-field">
                    <label>Title</label>
                    <select className="input-select" defaultValue="">
                        <option value="" disabled>Select here</option>
                        {/* Add title options here */}
                    </select>
                </div>
                <div className="form-field">
                    <label>First name</label>
                    <input type="text" placeholder="Enter here" className="input-text" />
                </div>
            </div>

            <div className="form-row">
                <div className="form-field">
                    <label>Last name</label>
                    <input type="text" placeholder="Enter here" className="input-text" />
                </div>
                <div className="form-field">
                    <label>Email address</label>
                    <input type="email" placeholder="Enter here" className="input-text" />
                </div>
            </div>
            
            <div className="form-row">
                <div className="form-field">
                    <label>Phone number</label>
                    {/* Simplified phone number input with a dropdown for country code */}
                    <div className="phone-input-group">
                        <select className="input-country-code" defaultValue="+234">
                            <option value="+234" disabled>🇳🇬 +234</option>
                            {/* Add other country codes */}
                        </select>
                        <input type="tel" placeholder="Enter here" className="input-text phone-number-input" />
                    </div>
                </div>
                <div className="form-field">
                    <label>Residential address</label>
                    <input type="text" placeholder="Enter here" className="input-text" />
                </div>
            </div>
            
            <div className="form-row single-field-row">
                <div className="form-field">
                    <label>City/Town</label>
                    <select className="input-select" defaultValue="">
                        <option value="" disabled>Select here</option>
                        {/* Add city/town options here */}
                    </select>
                </div>
            </div>
        </div>
        </div>
    );
};

export default PersonalInformationForm;