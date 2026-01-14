import React from "react";
import join1 from "../Assets/join1.jpg"; // Awareness & Community Events
import join2 from "../Assets/join2.jpg"; // Fundraising Events
import join3 from "../Assets/join3.jpg"; // Support & Community-Building Events
import { FaCalendarAlt, FaMapMarkerAlt, FaArrowRight } from "react-icons/fa";

const events = [
  {
    id: 1,
    title: "Awareness & Community Events",
    description:
      "Join hands with others in walks, vigils, and health fairs that spread knowledge, honor survivors, and remind us all of the power of unity in the fight against cancer.",
    date: "September",
    location: "United States",
    image: join1,
  },
  {
    id: 2,
    title: "Fundraising Events",
    description:
      "From galas to grassroots efforts, fundraising events fuel research, patient support, and awareness initiatives - turning generosity into real, lasting impact.",
    date: "September",
    location: "Brazil",
    image: join2,
  },
  {
    id: 3,
    title: "Support & Community-Building Events",
    description:
      "Celebrate survivorship, find strength in shared stories, and connect with others through events designed to bring comfort, healing, and encouragement.",
    date: "January",
    location: "Paris",
    image: join3,
  },
  {
    id: 4,
    title: "Support & Community-Building Events",
    description:
      "Celebrate survivorship, find strength in shared stories, and connect with others through events designed to bring comfort, healing, and encouragement.",
    date: "January",
    location: "Paris",
    image: join1,
  },
  {
    id: 5,
    title: "Support & Community-Building Events",
    description:
      "Celebrate survivorship, find strength in shared stories, and connect with others through events designed to bring comfort, healing, and encouragement.",
    date: "January",
    location: "Paris",
    image: join2,
  },
  {
    id: 6,
    title: "Support & Community-Building Events",
    description:
      "Celebrate survivorship, find strength in shared stories, and connect with others through events designed to bring comfort, healing, and encouragement.",
    date: "January",
    location: "Paris",
    image: join3,
  },
];

const JoinMovement = () => {
  return (
    <section className="join-section">
      <h2>JOIN THE MOVEMENT</h2>
      <p className="join-subtitle">
        Be part of upcoming events that raise awareness, inspire action, and
        make a lasting impact in the lives of those affected by cancer.
      </p>

      <div className="event-grid">
        {events.map((event) => (
          <div className="event-card" key={event.id}>
            <img src={event.image} alt={event.title} className="event-image" />
            <div className="event-info">
              <h3>
                {event.title} <FaArrowRight className="arrow-icon" />
              </h3>
              <p>{event.description}</p>
              <div className="event-meta">
                <div>
                  <FaCalendarAlt className="meta-icon" /> {event.date}
                </div>
                <div>
                  <FaMapMarkerAlt className="meta-icon" /> {event.location}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="btnend">
      <button className="joinButton">See all events</button>
      </div>
    </section>
  );
};

export default JoinMovement;
