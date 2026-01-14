import React, { useState } from "react";
import { FiChevronDown, FiChevronUp } from "react-icons/fi";
import SearchSection from "../Components/SearchSection";

const Faq = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "How do I promote fundraising for a charity event?",
      answer:
        "You can promote a fundraising event through social media, local media outlets, and community engagement. Use storytelling to inspire people to get involved.",
    },
    {
      question: "Fundraising & Donations",
      answer:
        "Fundraising allows us to provide resources and care to patients. You can donate, sponsor, or host events to raise funds.",
    },
    {
      question: "How do I plan a fundraising event?",
      answer:
        "Start by defining your goal, finding a venue, and assembling volunteers. Leverage partnerships and social platforms for promotion.",
    },
    {
      question: "How do I become a partner?",
      answer:
        "Simply click the 'Become Our Partner' button and complete the partnership form. Our team will reach out to you shortly.",
    },
    {
      question: "Events & Volunteering",
      answer:
        "You can volunteer by signing up on our website. Every helping hand makes a big impact in supporting patients.",
    },
    {
      question: "Why participate in charity event?",
      answer:
        "Because your involvement changes lives — it brings hope, raises awareness, and supports patients through tough times.",
    },
  ];

  // Split FAQs into two groups of 3
  const firstColumn = faqs.slice(0, 3);
  const secondColumn = faqs.slice(3, 6);

  return (
    <section className="faq-section">
      <h2>FREQUENTLY ASKED QUESTIONS</h2>
      <p> Whether you're seeking information about support services, fundraising, or medical resources, our FAQ section is here to guide you</p>
      <SearchSection />

      <div className="faq-wrapper">
       
        <div className="faq-container">
          {faqs.map((faq, index) => {
            const actualIndex = index + 3; // Adjust index for proper toggling
            return (
              <div key={actualIndex} className="faq-item">
                <div
                  className="faq-question"
                  onClick={() => toggleFAQ(actualIndex)}
                >
                  <h3>{faq.question}</h3>
                  <span>
                    {activeIndex === actualIndex ? <FiChevronUp /> : <FiChevronDown />}
                  </span>
                </div>
                {activeIndex === actualIndex && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Faq;