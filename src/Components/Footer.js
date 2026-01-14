import React from "react";
import { RiInformation2Line } from "react-icons/ri";
import { FiFacebook, FiTwitter, FiInstagram, FiYoutube, FiMail } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="footer">
      {/* Top Banner */}
      <div className="footer-top">
        <div className="footer-top-content">
          <span className="footer-top-icon"><RiInformation2Line /></span>
          <p>Together, no one faces cancer alone</p>
        </div>
        <button className="footer-connect-btn">Connect</button>
      </div>

      {/* Main Footer */}
      <div className="footer-main">
        <div className="border-line">
        <div className="footer-header">
          <div className="bdond">
            <h3>BONDEDTHRUCANCER</h3>
            <p>CANCER SUPPORT</p>
          </div>

          <div className="footer-contact">
            <p>
              <strong>Email Address:</strong>{" "}
              <a href="mailto:bondedthrucancer@gmail.com">bondedthrucancer@gmail.com</a>
            </p>
            </div>
            <div className="footer-social">
              <p>Social Links:</p>
              <div className="footer-icons">
                <a href="#"><FiFacebook /></a>
                <a href="#"><FiTwitter /></a>
                <a href="#"><FiInstagram /></a>
                <a href="#"><FiYoutube /></a>
              </div>
            </div>
          </div>
        </div>
        </div>

        {/* Footer Links */}
        <div className="footer-links">
          <div className="f-link1">
            <h4>Quick Navigations</h4>
            <ul>
              <li>Home</li>
              <li>About Us</li>
              <li>Partnerships</li>
              <li>Find a Buddy</li>
              <li>Resources</li>
              <li>Events</li>
              <li>Contact</li>
            </ul>
          </div>

          <div className="f-link1">
            <h4>Support & Help</h4>
            <ul>
              <li>FAQ</li>
              <li>Patient Support</li>
              <li>Volunteer Support</li>
              <li>Accessibility Options</li>
              <li>AI Translation</li>
            </ul>
          </div>

          <div className="f-link1">
            <h4>Get Involved</h4>
            <ul>
              <li>Become a Volunteer</li>
              <li>Start Fundraising</li>
              <li>Partner with Us</li>
              <li>Donate</li>
            </ul>
          </div>

          <div className="f-link1">
            <h4>Legal & Trust</h4>
            <ul>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
              <li>Disclaimer</li>
            </ul>
          </div>

          <div className="f-link1">
            <h4>Recognition</h4>
            <p>
              BondedThruCancer is a registered nonprofit organization supporting
              BAME cancer patients worldwide.
            </p>
          </div>

          <div className="news">
            <h4>Newsletter</h4>
            <p>
              Stay informed and inspired with our carefully curated newsletter.
              Weekly updates, insights, and tips straight to your inbox.
            </p>
            <div className="newsletter-form">
              <input type="email" placeholder="Email Address" />
              <button className="sub">Subscribe Now</button>
            </div>
          </div>
        </div>
    

      {/* Bottom Strip */}
      <div className="footer-bottom">
        <p>
          © 2025 BondedThruCancer. All rights reserved.
        </p>
        <small>
          BondedThruCancer is a registered nonprofit organization dedicated to
          supporting BAME cancer patients through community, resources, and partnerships.
        </small>
      </div>
    
    </footer>
  );
};

export default Footer;
