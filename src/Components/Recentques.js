import React from "react";
import { FiChevronRight } from "react-icons/fi";
import Recent from "../Stylingfiles/Recent.css";    

const RelatedContent = () => {
  const links = [
    { title: "Cookies", href: "#" },
    { title: "Accessibility", href: "#" },
    { title: "Terms of service", href: "#" },
  ];

  return (
    <div className="related-overral">
    <div className="related-wrapper">
      <div className="related-card">
        <h3 className="related-title">Related Content</h3>
        <div className="related-links">
          {links.map((link, index) => (
            <a key={index} href={link.href} className="related-link">
              {link.title}
              <FiChevronRight className="related-icon" />
            </a>
          ))}
        </div>
      </div>

      <button className="copy-btn">Copy page</button>
    </div>
      {/* <div className='row'>
        <div className="row-slide">
            <li><a href="#">What we do</a></li>
            <li><a href="#">Working with Us</a></li>
            <li><a href="#">Contact Us</a></li>
            <li><a href="#">Meet the Team</a></li>
            <li><a href="#">News</a></li>
            <li><a href="#">Our Privacy</a></li>
            <li><a href="/partners">Partners</a></li>
            


        </div>
        </div> */}
    </div>
  );
};

export default RelatedContent;
