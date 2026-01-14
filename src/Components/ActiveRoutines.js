import React from "react";
import active1 from "../Assets/active1.png";
import active2 from "../Assets/active2.png";
import active3 from "../Assets/active3.png";
import active4 from "../Assets/active4.png";

const routines = [
  {
    id: 1,
    image: active1,
    title: "Cycling",
    description:
      "Pedal with purpose in cycling challenges and community rides that unite people for a cause. Whether short or long distance, your ride helps drive progress in cancer awareness, research, and care.",
  },
  {
    id: 2,
    image: active2,
    title: "Swimming",
    description:
      "Dive into a fun and refreshing way to support the fight against cancer. Whether it’s a community swim, a relay challenge, or a long-distance event, every stroke helps raise awareness and funds for vital programs.",
  },
  {
    id: 3,
    image: active3,
    title: "Running",
    description:
      "From 5Ks to marathons, running events bring people together to honor survivors, remember loved ones, and raise money for cancer research and support services. Every step makes a difference.",
  },
  {
    id: 4,
    image: active4,
    title: "Hiking",
    description:
      "Take your passion for the outdoors to new heights. Hiking events combine nature, fitness, and community spirit, all while supporting those affected by cancer and funding life-saving initiatives.",
  },
];

const ActiveRoutines = () => {
  return (
    <section className="routines-section">
      <h2>ACTIVE ROUTINES</h2>
      <p className="routines-subtitle">
        If you're taking on a physical challenge to raise money, we've got you
        covered — whatever your fitness level. From training plans to nutrition
        advice, it's all here.
      </p>

      <div className="routines-grid">
        {routines.map((routine) => (
          <div key={routine.id} className="routine-card">
            <div className="routine-image-wrapper">
              <img src={routine.image} alt={routine.title} />
            </div>
            <h3>{routine.title}</h3>
            <p>{routine.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ActiveRoutines;
