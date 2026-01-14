import React from 'react';
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { useState } from 'react';
import '../Stylingfiles/PartnerRegistrationForm.css';

const RegistrationPartner = () => {

    // State management for form fields (example, you'd expand this)
    const [formData, setFormData] = useState({
        companyName: '',
        companyUrl: '',
        email: '',
        password: '',
        whyPartnering: '',
        title: '',
        firstName: '',
        lastName: '',
        phoneNumber: '',
        idNumber: '',
        tin: '',
        residentialAddress: '',
        stateOfOrigin: '',
        lga: '',
        city: '',
        landmark: '',
        howHeard: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form Data Submitted:', formData);
        alert('Registration form submitted! Check console for data.');
        // Here you would integrate with your backend API
    };


  return (
    <div>
        <Header />
        <div className="partner-registration-container">
            <h1 className="main-title">REGISTER AS A PARTNER</h1>

            <form onSubmit={handleSubmit}>
                {/* ------------------------------------------- */}
                {/* 🏢 Company Informations Section */}
                {/* ------------------------------------------- */}
                <h2 className="section-subtitle">Company Informations</h2>
                <div className="form-row">
                    <div className="form-field">
                        <label htmlFor="companyName">Company name</label>
                        <input
                            type="text"
                            id="companyName"
                            name="companyName"
                            placeholder="Enter here"
                            className="input-text"
                            value={formData.companyName}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-field">
                        <label htmlFor="companyUrl">Company URL</label>
                        <div className="input-group-url">
                            <span className="url-prefix">BondedThruCancer.com/</span>
                            <input
                                type="text"
                                id="companyUrl"
                                name="companyUrl"
                                placeholder="Store URL"
                                className="input-text url-input"
                                value={formData.companyUrl}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-field">
                        <label htmlFor="email">Email Address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Enter here"
                            className="input-text"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-field">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Enter here"
                            className="input-text"
                            value={formData.password}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="form-row full-width-field">
                    <div className="form-field">
                        <label htmlFor="whyPartnering">Why partnering with us?</label>
                        <textarea
                            id="whyPartnering"
                            name="whyPartnering"
                            placeholder="Why partnering with us?"
                            className="input-textarea"
                            rows="5"
                            value={formData.whyPartnering}
                            onChange={handleChange}
                        ></textarea>
                    </div>
                </div>

                {/* ------------------------------------------- */}
                {/* 👤 Personal Informations Section */}
                {/* ------------------------------------------- */}
                <h2 className="section-subtitle">Personal Informations</h2>
                <div className="form-row">
                    <div className="form-field">
                        <label htmlFor="title">Title</label>
                        <select
                            id="title"
                            name="title"
                            className="input-select"
                            value={formData.title}
                            onChange={handleChange}
                        >
                            <option value="" disabled>Select here</option>
                            <option value="Mr">Mr.</option>
                            <option value="Ms">Ms.</option>
                            <option value="Mrs">Mrs.</option>
                            <option value="Dr">Dr.</option>
                        </select>
                    </div>
                    <div className="form-field">
                        <label htmlFor="firstName">First Name</label>
                        <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            placeholder="Enter here"
                            className="input-text"
                            value={formData.firstName}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-field">
                        <label htmlFor="lastName">Last Name</label>
                        <input
                            type="text"
                            id="lastName"
                            name="lastName"
                            placeholder="Enter here"
                            className="input-text"
                            value={formData.lastName}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-field">
                        <label htmlFor="phoneNumber">Phone Number</label>
                        <div className="phone-input-group">
                            <select
                                className="input-country-code"
                                name="countryCode" // You might want a separate state for country code
                                defaultValue="+234"
                            >
                                <option value="+234">🇳🇬 +234</option>
                                {/* Add more country codes as needed */}
                            </select>
                            <input
                                type="tel"
                                id="phoneNumber"
                                name="phoneNumber"
                                placeholder="Enter here"
                                className="input-text phone-number-input"
                                value={formData.phoneNumber}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                </div>

                {/* ------------------------------------------- */}
                {/* 🔐 Confidentials Section */}
                {/* ------------------------------------------- */}
                <h2 className="section-subtitle">Confidentials</h2>
                <div className="form-row">
                    <div className="form-field">
                        <label htmlFor="idNumber">ID Number</label>
                        <input
                            type="text"
                            id="idNumber"
                            name="idNumber"
                            placeholder="Enter here"
                            className="input-text"
                            value={formData.idNumber}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="form-field">
                        <label htmlFor="tin">TIN</label>
                        <input
                            type="text"
                            id="tin"
                            name="tin"
                            placeholder="Enter you tax id number"
                            className="input-text"
                            value={formData.tin}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Map placeholder image */}
                <div className="map-placeholder">

                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.171069297549!2d-0.006900824538138729!3d51.51007746050923!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487602a985c1842b%3A0xfda7642f82190bc7!2sEast%20India!5e0!3m2!1sen!2sng!4v1764335266455!5m2!1sen!2sng" 
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                        ></iframe>

                </div>

                {/* Residential Address (Repeated from image 3, assuming it's distinct from above) */}
                <div className="form-row full-width-field">
                    <div className="form-field">
                        <label htmlFor="residentialAddress">Residential Address</label>
                        <input
                            type="text"
                            id="residentialAddress"
                            name="residentialAddress"
                            placeholder="Enter here"
                            className="input-text"
                            value={formData.residentialAddress}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-field">
                        <label htmlFor="stateOfOrigin">State of Origin</label>
                        <select
                            id="stateOfOrigin"
                            name="stateOfOrigin"
                            className="input-select"
                            value={formData.stateOfOrigin}
                            onChange={handleChange}
                        >
                            <option value="" disabled>Select here</option>
                            {/* Add state options */}
                        </select>
                    </div>
                    <div className="form-field">
                        <label htmlFor="lga">L.G.A</label>
                        <select
                            id="lga"
                            name="lga"
                            className="input-select"
                            value={formData.lga}
                            onChange={handleChange}
                        >
                            <option value="" disabled>Select here</option>
                            {/* Add LGA options */}
                        </select>
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-field">
                        <label htmlFor="city">City</label>
                        <select
                            id="city"
                            name="city"
                            className="input-select"
                            value={formData.city}
                            onChange={handleChange}
                        >
                            <option value="" disabled>Select here</option>
                            {/* Add city options */}
                        </select>
                    </div>
                    <div className="form-field">
                        <label htmlFor="landmark">Landmark</label>
                        <select
                            id="landmark"
                            name="landmark"
                            className="input-select"
                            value={formData.landmark}
                            onChange={handleChange}
                        >
                            <option value="" disabled>Select your closest junction</option>
                            {/* Add landmark options */}
                        </select>
                    </div>
                </div>

                {/* ------------------------------------------- */}
                {/* 👂 How did you hear about us? Section */}
                {/* ------------------------------------------- */}
                <div className="form-row full-width-field">
                    <div className="form-field">
                        <label htmlFor="howHeard">How did you hear about BondedThruCancer?</label>
                        <select
                            id="howHeard"
                            name="howHeard"
                            className="input-select"
                            value={formData.howHeard}
                            onChange={handleChange}
                        >
                            <option value="" disabled>Select here</option>
                            <option value="Social Media">Social Media</option>
                            <option value="Friend/Family">Friend/Family</option>
                            <option value="Online Search">Online Search</option>
                            <option value="Advertisement">Advertisement</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                </div>
                
                <p className="terms-privacy-text">
                    By continuing, you accept our <a href="#">privacy policy</a> & <a href="#">terms of service</a>
                </p>

                <button type="submit" className="register-now-button">
                    Register Now
                </button>
            </form>
        </div>
        <Footer />
    </div>
  )
}

export default RegistrationPartner