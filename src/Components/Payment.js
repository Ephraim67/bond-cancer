import React, { useState } from 'react';
import '../Stylingfiles/PaymentForm.css';
import pystack from "../Assets/pystack.png";
import mastercard from "../Assets/mastercard.png";
import flutterwave from "../Assets/flutterwave.png";
import kora from "../Assets/kora.png";
import Footer from "../Components/Footer"


// Placeholder components for the payment method logos
const MastercardLogo = () => (
    <div className="payment-logo mastercard-logo">
        
        <img src={mastercard} alt="mastercard" />
      
    </div>
);
const PaystackLogo = () => (
    <div className="payment-logo paystack-logo">
        <img src={pystack} alt="paystack" />
       
    </div>
);
const FlutterwaveLogo = () => (
    <div className="payment-logo flutterwave-logo">
        <img src={flutterwave} alt="flutterwave" />
     
    </div>
);
const KoraLogo = () => (
    <div className="payment-logo kora-logo">
        <img src={kora} alt="kora" />
      
    </div>
);


const Payment = ({ amount = 1500 }) => {
    const [selectedMethod, setSelectedMethod] = useState('mastercard');
    const [cardDetails, setCardDetails] = useState({
        number: '',
        expiry: '',
        cvv: '',
    });

    const paymentMethods = [
        { id: 'mastercard', component: MastercardLogo },
        { id: 'paystack', component: PaystackLogo },
        { id: 'flutterwave', component: FlutterwaveLogo },
        { id: 'kora', component: KoraLogo },
    ];

    const handleCardChange = (e) => {
        setCardDetails({ ...cardDetails, [e.target.name]: e.target.value });
    };

    const handlePayment = () => {
        alert(`Paying $${amount} via ${selectedMethod}.`);
        // Add actual payment processing logic here
    };

    return (
        <div>
        <div className="payment-container">
            <h2 className="section-header">Select a payment method</h2>

            {/* Payment Method Selection Cards (Flexbox) */}
            <div className="payment-method-selection">
                {paymentMethods.map((method) => (
                    <div
                        key={method.id}
                        className={`method-card ${selectedMethod === method.id ? 'selected' : ''}`}
                        onClick={() => setSelectedMethod(method.id)}
                    >
                        <method.component />
                    </div>
                ))}
            </div>

            {/* Inline Payment Option (Top of Card Details section) */}
            <div className="inline-payment-option">
                <div className="inline-logo-wrapper">
                    <MastercardLogo />
                </div>
                <button className="inline-pay-button" onClick={handlePayment}>
                    Pay ${amount}
                </button>
            </div>

            {/* Card Details Input Section */}
            <div className="card-details-section">
                <p className="card-details-header">Enter your card details to pay</p>

                <div className="card-number-field">
                    <label htmlFor="cardNumber">CARD NUMBER</label>
                    <input
                        id="cardNumber"
                        name="number"
                        type="text"
                        placeholder="0000 0000 0000 0000"
                        value={cardDetails.number}
                        onChange={handleCardChange}
                        maxLength="19" // Standard card number length + spaces
                        className="input-field"
                    />
                </div>

                <div className="card-security-row">
                    <div className="security-field expiry-field">
                        <label htmlFor="cardExpiry">CARD EXPIRY</label>
                        <input
                            id="cardExpiry"
                            name="expiry"
                            type="text"
                            placeholder="MM / YY"
                            value={cardDetails.expiry}
                            onChange={handleCardChange}
                            maxLength="5"
                            className="input-field"
                        />
                    </div>

                    <div className="security-field cvv-field">
                        <label htmlFor="cardCVV">CVV</label>
                        <input
                            id="cardCVV"
                            name="cvv"
                            type="password"
                            placeholder="123"
                            value={cardDetails.cvv}
                            onChange={handleCardChange}
                            maxLength="4"
                            className="input-field"
                        />
                    </div>
                  
                </div>

              <button className="payyybutton" onClick={handlePayment}>
                    Pay ${amount}
                </button>     
            </div>
          
           
        </div>
          <Footer />
          </div>

    );
};

export default Payment;