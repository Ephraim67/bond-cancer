import React, { useState } from 'react';
import '../Stylingfiles/KeepInTouch.css';
import { IoMailOutline, IoChatbubbleOutline, IoCallOutline } from "react-icons/io5";

const KeepInTouch = () => {
    const [preferences, setPreferences] = useState({
        email: false,
        text: false,
        call: false,
    });

    const togglePreference = (key) => {
        setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <div className="keep-in-touch-container">
            <h1 className="main-title">Keep in touch</h1>
            
            <p className="intro-text">
                We're so pleased you'd like to help people with cancer live life. We'll use your details to fulfil your request. We may contact you again by post or phone to tell you more about our services and other ways you can help, including opportunities to donate, volunteer or fundraise.
            </p>

            <h2 className="section-subtitle">How would you like to keep in touch with us?</h2>
            
            <div className="contact-options">
                {/* Email Option */}
                <div 
                    className={`contact-card ${preferences.email ? 'selected-card' : ''}`}
                    onClick={() => togglePreference('email')}
                >
                    <IoMailOutline className="card-icon" />
                    <label className="card-label">
                        <input type="checkbox" checked={preferences.email} readOnly />
                        By email
                    </label>
                </div>
                
                {/* Text Option */}
                <div 
                    className={`contact-card ${preferences.text ? 'selected-card' : ''}`}
                    onClick={() => togglePreference('text')}
                >
                    <IoChatbubbleOutline className="card-icon" />
                    <label className="card-label">
                        <input type="checkbox" checked={preferences.text} readOnly />
                        By text
                    </label>
                </div>

                {/* Call Option */}
                <div 
                    className={`contact-card ${preferences.call ? 'selected-card' : ''}`}
                    onClick={() => togglePreference('call')}
                >
                    <IoCallOutline className="card-icon" />
                    <label className="card-label">
                        <input type="checkbox" checked={preferences.call} readOnly />
                        By call
                    </label>
                </div>
            </div>

            <p className="privacy-text">
                We promise to keep your details safe and never sell or swap them with anyone. Our <a href="#" className="privacy-link">privacy policy</a> explains how we keep this promise. If you don't want to hear from us, or change your mind about how we contact you, email <a href="mailto:contact@bondedthrucancer.org">contact@bondedthrucancer.org</a> or call <span className="phone-number">02489608389</span>
            </p>

            {/* Buttons */}
            <div className="button-group">
                <button className="button primary-button">
                    Proceed to payment
                </button>
                <button className="button secondary-button">
                    Back
                </button>
            </div>
        </div>
    );
};

export default KeepInTouch;