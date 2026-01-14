import React from "react";
import medal from "../Assets/medal.png"; // medal icon image
import mansit from "../Assets/mansit.png"; // main left image
import { FaLightbulb } from "react-icons/fa";

const StarOfTheMonth = () => {
  return (
    <section className="star-section">
      <div className="star-header">
        <h2>STAR OF THE MONTH</h2>
        <p>Your journey with BondedThruCancer begins in just few steps</p>
      </div>

      <div className="star-content">
        <div className="star-image">
          <img src={mansit} alt="Star of the Month" />
        </div>

        <div className="star-text">
          <img src={medal} alt="Award" className="award-icon" />
          <h3>SURVIVAL CLAIR GEORGE</h3>

          <p>
            This month, we’re proud to celebrate Grace Amadi, whose unwavering
            dedication to comforting patients during chemotherapy sessions has
            touched countless hearts within our community. Grace has been a
            constant source of light, offering not only her time but also her
            compassion, warmth, and genuine care to those navigating some of
            life’s most difficult moments. Her presence brings comfort and hope,
            transforming hospital rooms into spaces filled with laughter,
            courage, and resilience. Through her selfless acts of service and
            her belief in the power of kindness, Grace continues to remind us
            that even the smallest gestures of compassion can make a lasting
            difference in someone’s healing journey.
          </p>

          <p>
            Her story is a true reflection of empathy, strength, and humanity —
            qualities that inspire us all to give more, love deeply, and stand
            together in support of one another.
          </p>

          <div className="quote-section">
            <FaLightbulb className="quote-icon" />
            <p>
              Every time I walk into the ward, I see courage in the eyes of
              people fighting battles unseen. They give me strength throughout
              the period.
            </p>
          </div>

          <div className="signature">
            <strong>CLAIR GEORGE</strong>
            <p>October 2025</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StarOfTheMonth;
