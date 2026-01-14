import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import "../Stylingfiles/PartnerCarousel.css";
import aviva from "../Assets/aviva.png";
import boots from "../Assets/boots.png";
import cardfactory from "../Assets/cardfactory.png";
import flight from "../Assets/flight.png";
import green from "../Assets/green.png";
import mands from "../Assets/mands.png";



const partners = [
  { name: "Aviva", logo: aviva, text: "We have worked with Aviva since 2020..." },
  { name: "Boots", logo: boots, text: "We have worked with Boots since 2020..." },
  { name: "Cardfactory", logo: cardfactory, text: "We have worked with Cardfactory since 2020..." },
  { name: "Green King", logo: green, text: "We have worked with Green King since 2020..." },
  { name: "Flight Centre", logo: flight, text: "We have worked with Flight Centre since 2020..." },
  { name: "Marks and Spencer Cafe", logo: mands, text: "We have worked with M&S Cafe since 2020..." }
];


const PrevArrow = ({ className, onClick }) => (
  <button className={`${className} custom-arrow prev`} onClick={onClick} aria-label="Previous">‹</button>
);
const NextArrow = ({ className, onClick }) => (
  <button className={`${className} custom-arrow next`} onClick={onClick} aria-label="Next">›</button>
);

const PartnerCarousel = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: false,
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      { breakpoint: 900, settings: { slidesToShow: 2 } },
      { breakpoint: 600, settings: { slidesToShow: 1 } }
    ]
  };

  return (
    <div className="partner-carousel-section">
      

      <Slider {...settings} className="partner-carousel">
        {partners.map((item, i) => (
          <div key={i} className="carousel-card-wrapper">
            <div className="partner-card-caro">
              <img src={item.logo} alt={item.name} className="partner-logo" />
              <h3 className="partner-title">
                 {item.name} <span className="arrow">→</span>
              </h3>
              <p className="partner-text">{item.text}</p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default PartnerCarousel;
