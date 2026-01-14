import React, { useState } from "react";
import "../Stylingfiles/Accord.css";

const AccordionSection = () => {
  // separate state for each section
  const [activeIndex1, setActiveIndex1] = useState(null);
  const [activeIndex2, setActiveIndex2] = useState(null);
  const [activeIndex3, setActiveIndex3] = useState(null);
  const [activeIndex4, setActiveIndex4] = useState(null);
  const [activeIndex5, setActiveIndex5] = useState(null);
  const [activeIndex6, setActiveIndex6] = useState(null);


  const data1 = [
    { title: "Personal details", content: "Details about the person go here..." },
    { title: "Billing and insurance informations", content: "Billing and insurance details go here..." },
    { title: "Medical history and treatment information", content: "Medical history details go here..." },
    { title: "Website usage data", content: "Website usage data goes here..." },
  ];

  const data2 = [
    { title: "Coordinating medical treatment and supportive care", content: "Supportive care coordination details go here..." },
    { title: "Communicating with you about appointments, services or resources", content: "Communication details go here..." },
    { title: "Processing billing and insurance claims", content: "Billing process info goes here..." },
    { title: "Improving our website and patient experience", content: "Website improvement details go here..." },
  ];
  const data3 = [
    { title: "Encryption and secure storage", content: "Supportive care coordination details go here..." },
    { title: "Restricted access to authorized personel only", content: "Communication details go here..." },
    { title: "Regular reviews to ensure compliance with healthcare privacy standards", content: "Billing process info goes here..." },
    
  ];
  const data4 = [
    { title: "Personal information", content: "Supportive care coordination details go here..." },
    { title: "Special category data", content: "Communication details go here..." },
    { title: "Criminal offence data", content: "Billing process info goes here..." },
  ];
  const data5 = [
    { title: "Coordinate care with other healthcare providers", content: "Supportive care coordination details go here..." },
    { title: "Process insurance or payment services", content: "Communication details go here..." },
    { title: "Comply with legal or regulatory requirements", content: "Billing process info goes here..." },

  ];
  const data6 = [
    { title: "Overview", content: "Supportive care coordination details go here..." },
    { title: "Further information", content: "Communication details go here..." },

  ];

  const toggleAccordion1 = (index) => {
    setActiveIndex1(activeIndex1 === index ? null : index);
  };

  const toggleAccordion2 = (index) => {
    setActiveIndex2(activeIndex2 === index ? null : index);
  };
  const toggleAccordion3 = (index) => {
    setActiveIndex3(activeIndex3 === index ? null : index);
  };
  const toggleAccordion4 = (index) => {
    setActiveIndex4(activeIndex4 === index ? null : index);
  };
  const toggleAccordion5 = (index) => {
    setActiveIndex5(activeIndex5 === index ? null : index);
  };
  const toggleAccordion6 = (index) => {
    setActiveIndex6(activeIndex6 === index ? null : index);
  };

  return (
    <div>
      {/* SECTION 1 */}
      <div className="accordion-container">
        <h2 className="accordion-title">INFORMATIONS WE COLLECT</h2>
        <p className="accordion-subtext">
          We collect only the information needed to provide you with the highest level of care and service. This may include:
        </p>

        {data1.map((item, index) => (
          <div key={index} className="accordion-item">
            <div
              className={`accordion-header ${activeIndex1 === index ? "active" : ""}`}
              onClick={() => toggleAccordion1(index)}
            >
              <span className="homely">{item.title}</span>
              <span className="accordion-icon">{activeIndex1 === index ? "−" : "+"}</span>
            </div>

            {activeIndex1 === index && (
              <div className="accordion-content">
                <p>{item.content}</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* SECTION 2 */}
      <div className="accordion-container">
        <h2 className="accordion-title">HOW WE USE YOUR INFORMATIONS</h2>
        <p className="accordion-subtext">
          Your information is used solely to support your care and improve our services, including:
        </p>

        {data2.map((item, index) => (
          <div key={index} className="accordion-item">
            <div
              className={`accordion-header ${activeIndex2 === index ? "active" : ""}`}
              onClick={() => toggleAccordion2(index)}
            >
              <span className="homely">{item.title}</span>
              <span className="accordion-icon">{activeIndex2 === index ? "−" : "+"}</span>
            </div>

            {activeIndex2 === index && (
              <div className="accordion-content">
                <p>{item.content}</p>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* SECTION 3 */}
      <div className="accordion-container">
        <h2 className="accordion-title">How we protect your informations</h2>
        <p className="accordion-subtext">
          We use strict security measures to keep your data safe, including
        </p>

        {data3.map((item, index) => (
          <div key={index} className="accordion-item">
            <div
              className={`accordion-header ${activeIndex3 === index ? "active" : ""}`}
              onClick={() => toggleAccordion3(index)}
            >
              <span className="homely">{item.title}</span>
              <span className="accordion-icon">{activeIndex3 === index ? "−" : "+"}</span>
            </div>

            {activeIndex3 === index && (
              <div className="accordion-content">
                <p>{item.content}</p>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* SECTION 4*/}
      <div className="accordion-container">
        <h2 className="accordion-title">Lawful basis processing</h2>
        <p className="accordion-subtext">
          We use strict security measures to keep your data safe, including
        </p>

        {data4.map((item, index) => (
          <div key={index} className="accordion-item">
            <div
              className={`accordion-header ${activeIndex4 === index ? "active" : ""}`}
              onClick={() => toggleAccordion4(index)}
            >
              <span className="homely">{item.title}</span>
              <span className="accordion-icon">{activeIndex4 === index ? "−" : "+"}</span>
            </div>

            {activeIndex4 === index && (
              <div className="accordion-content">
                <p>{item.content}</p>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* SECTION 5 */}
      <div className="accordion-container">
        <h2 className="accordion-title">Sharing of information</h2>
        <p className="accordion-subtext">
          We do not sell or trade your personal information. We may share it only when necessary
        </p>

        {data5.map((item, index) => (
          <div key={index} className="accordion-item">
            <div
              className={`accordion-header ${activeIndex5 === index ? "active" : ""}`}
              onClick={() => toggleAccordion5(index)}
            >
              <span className="homely">{item.title}</span>
              <span className="accordion-icon">{activeIndex5 === index ? "−" : "+"}</span>
            </div>

            {activeIndex5 === index && (
              <div className="accordion-content">
                <p>{item.content}</p>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* SECTION 6 */}
      <div className="accordion-container">
        <h2 className="accordion-title">International transfer</h2>
        <p className="accordion-subtext">
          We do not sell or trade your personal information. We may share it only when necessary
        </p>

        {data6.map((item, index) => (
          <div key={index} className="accordion-item">
            <div
              className={`accordion-header ${activeIndex6 === index ? "active" : ""}`}
              onClick={() => toggleAccordion6(index)}
            >
              <span className="homely">{item.title}</span>
              <span className="accordion-icon">{activeIndex6 === index ? "−" : "+"}</span>
            </div>

            {activeIndex6 === index && (
              <div className="accordion-content">
                <p>{item.content}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AccordionSection;
