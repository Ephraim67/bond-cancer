import React from "react";
import "../Stylingfiles/Part.css";
import aviva from "../Assets/aviva.png";
import boots from "../Assets/boots.png";
import cardfactory from "../Assets/cardfactory.png";
import flight from "../Assets/flight.png";
import green from "../Assets/green.png";
import mands from "../Assets/mands.png";
import home from "../Assets/home.png";
import holly from "../Assets/holly.png";
import warner from "../Assets/warner.png";


const partners = [
  {
    name: "aviva",
    logo: aviva,
    text: "We have worked with Aviva since 2020 to support customers living with cancer with the insurance claim process..."
  },
  {
    name: "Boots",
    logo:  boots,
    text: "We have worked with Boots since 2020 to support customers living with cancer with the insurance claim process..."
  },
  {
    name: "Cardfactory",
    logo:  cardfactory,
    text: "We have worked with Cardfactory since 2020 to support customers living with cancer with the insurance claim process..."
  },
  {
    name: "Green King",
    logo:  green,
    text: "We have worked with Green King since 2020 to support customers living with cancer with the insurance claim process..."
  },
  {
    name: "Flight Centre",
    logo:  flight,
    text: "We have worked with Flight Centre since 2020 to support customers living with cancer with the insurance claim process..."
  },
  {
    name: "Homebase",
    logo:  home,
    text: "We have worked with Homebase since 2020 to support customers living with cancer with the insurance claim process..."
  },
  {
    name: "Hollywood Bowl Group",
    logo:  holly,
    text: "We have worked with Hollywood Bowl Group since 2020 to support customers living with cancer with the insurance claim process..."
  },
  {
    name: "Warner Hotels",
    logo:  warner,
    text: "We have worked with Warner Hotels since 2020 to support customers living with cancer with the insurance claim process..."
  },
   {
    name: "aviva",
    logo: aviva,
    text: "We have worked with Aviva since 2020 to support customers living with cancer with the insurance claim process..."
  },
  {
    name: "Boots",
    logo:  boots,
    text: "We have worked with Boots since 2020 to support customers living with cancer with the insurance claim process..."
  },
  {
    name: "Flight Centre",
    logo:  flight,
    text: "We have worked with Flight Centre since 2020 to support customers living with cancer with the insurance claim process..."
  },
  {
    name: "Marks and Spencer Cafe",
    logo:  mands,
    text: "We have worked with M&S Cafe since 2020 to support customers living with cancer with the insurance claim process..."
  }
];

const Partners = () => {
  return (
    <div className="partners-section">
      <div className="partners-header">
        <h2>OUR PARTNERS</h2>
        <p>
          We can continue to give support to millions of people living with cancer thanks to the people and organisations 
          that support us. Find out more about our partners and the amazing things they do.
        </p>
      </div>

      <div className="partners-flex">
        {partners.map((item, i) => (
          <div className="partner-card" key={i}>
           <div className="partner-logo"> <img src={item.logo} alt={item.name} /></div>

            <h3 className="partner-title">
                <a href="/PartnerDetails">
              Our partnership with {item.name} <span className="arrow">→</span>
              </a>
            </h3>

            <p className="partner-text">{item.text}</p>
          </div>
        ))}
      </div>

    

    </div>
  );
};

export default Partners;
