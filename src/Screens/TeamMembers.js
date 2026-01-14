import React, { useState, useEffect } from 'react';
import AboutList from '../Components/AboutList';
import Header from '../Components/Header';
import Footer from '../Components/Footer';

const TeamMember = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);

  const teamMembers = [
    {
      name: "John Smith",
      title: "MD/CEO",
      description: "Jordan is a certified cardio and HIIT instructor, known for his high-energy classes that keep clients pushing to their limits. With a background in endurance sports, Jordan's focus is on building stamina and cardiovascular health through dynamic workouts. His upbeat personality and enthusiasm make every session motivating and fun. Jordan also loves to share his passion for running and regularly competes in marathons.",
      bgColor: "#D4E7F5",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
    },
    {
      name: "Roselyn Smith",
      title: "Cardio Doctor",
      description: "Jordan is a certified cardio and HIIT instructor, known for his high-energy classes that keep clients pushing to their limits. With a background in endurance sports, Jordan's focus is on building stamina and cardiovascular health through dynamic workouts. His upbeat personality and enthusiasm make every session motivating and fun. Jordan also loves to share his passion for running and regularly competes in marathons.",
      bgColor: "#F5D4C4",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"
    },
    {
      name: "Jennifer Zhao",
      title: "Admin",
      description: "Jordan is a certified cardio and HIIT instructor, known for his high-energy classes that keep clients pushing to their limits. With a background in endurance sports, Jordan's focus is on building stamina and cardiovascular health through dynamic workouts. His upbeat personality and enthusiasm make every session motivating and fun. Jordan also loves to share his passion for running and regularly competes in marathons.",
      bgColor: "#F5C4E0",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop"
    },
    {
      name: "Michael Chen",
      title: "Fitness Coach",
      description: "Jordan is a certified cardio and HIIT instructor, known for his high-energy classes that keep clients pushing to their limits. With a background in endurance sports, Jordan's focus is on building stamina and cardiovascular health through dynamic workouts. His upbeat personality and enthusiasm make every session motivating and fun. Jordan also loves to share his passion for running and regularly competes in marathons.",
      bgColor: "#C4E0F5",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop"
    },
    {
      name: "Sarah Johnson",
      title: "Nutrition Expert",
      description: "Jordan is a certified cardio and HIIT instructor, known for his high-energy classes that keep clients pushing to their limits. With a background in endurance sports, Jordan's focus is on building stamina and cardiovascular health through dynamic workouts. His upbeat personality and enthusiasm make every session motivating and fun. Jordan also loves to share his passion for running and regularly competes in marathons.",
      bgColor: "#E0F5C4",
      image: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=400&h=400&fit=crop"
    }
  ];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setItemsPerView(3);
      } else if (window.innerWidth >= 768) {
        setItemsPerView(2);
      } else {
        setItemsPerView(1);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, teamMembers.length - itemsPerView);

  const handlePrev = () => {
    setCurrentIndex(prev => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex(prev => Math.min(maxIndex, prev + 1));
  };

  return (
    <>
      <style>{`
      

        .container {
          max-width: 100%;
          margin: 0 auto;
        }

        .header {
          text-align: center;
          padding:30px 0;
        }

        .title {
          font-size: clamp(22px, 5vw, 48px);
          font-weight: 700;
          color: #1a1a1a;
          letter-spacing: -0.5px;
          margin-bottom: 10px;
        }

        .subtitle {
          font-size: clamp(14px, 2vw, 18px);
          color: #666;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .slider-container {
            width:90%;
            margin:auto;
          overflow: hidden;
          position: relative;
        }

        .slider-track {
          display: grid;
          gap: 30px;
          transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
          padding: 10px 0;
        }

        .team-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          display: flex;
          flex-direction: column;
        }

        .team-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 40px rgba(0, 0, 0, 0.12);
        }

        .card-image {
          width: 100%;
          height: 350px;
          position: relative;
          overflow: hidden;
          clip-path: polygon(0 0, 100% 0, 100% 85%, 50% 100%, 0 85%);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .card-image img {
          width: 200px;
          height: 200px;
          border-radius: 50%;
          object-fit: cover;
          border: 5px solid white;
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
        }

        .member-name {
          font-size: 28px;
          font-weight: 700;
          color: #1a1a1a;
          text-align: center;
          margin: 30px 20px 8px;
        }

        .member-title {
          font-size: 16px;
          font-weight: 600;
          color: #2196F3;
          text-align: center;
          margin-bottom: 20px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .member-description {
          font-size: 14px;
          line-height: 1.7;
          color: #666;
          padding: 0 30px 40px;
          text-align: center;
        }

        .controls {
          display: flex;
          justify-content: end;
          gap: 20px;          
          width:95%;
          margin:auto;
          margin: 30px 0;
        }

        .control-btn {
          width: 56px;
          height: 28px;
          border-radius: 16px;
          border: none;
          background: white;
          color: #666;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
        }

        .control-btn:hover:not(:disabled) {
          background: #2196F3;
          color: white;
          transform: scale(1.1);
          box-shadow: 0 6px 25px rgba(33, 150, 243, 0.3);
        }

        .control-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
        }

        .control-btn-next {
          background: #2196F3;
          color: white;
        }

        .control-btn-next:hover:not(:disabled) {
          background: #1976D2;
          transform: scale(1.1);
        }

        @media (max-width: 1023px) and (min-width: 768px) {
          .slider-track {
            gap: 25px;
          }
          
          .card-image {
            height: 320px;
          }
          
          .member-name {
            font-size: 24px;
            margin-top: 25px;
          }
          
          .member-description {
            font-size: 13px;
            padding: 0 25px 35px;
          }
        }

        @media (max-width: 767px) {
          .container {
            padding: 40px 15px;
          }
          
          
          .slider-track {
            gap: 20px;
          }
          
          .card-image {
            height: 300px;
          }
          
          .card-image img {
            width: 160px;
            height: 160px;
          }
          
          .member-name {
            font-size: 19px;
            margin-top: 20px;
          }
          
          .member-title {
            font-size: 14px;
          }
          
          .member-description {
            font-size: 13px;
            padding: 0 20px 30px;
          }
          
          .controls {
            gap: 15px;
          }
          
          .control-btn {
            width: 48px;
            height: 48px;
          }
        }
      `}</style>
      <div>

            <Header/>
            <AboutList/>
      
        <div className="container">
            
            <div className="header">
            <h1 className="title">MEET OUR TEAM MEMBERS</h1>
            <p className="subtitle">Behind every story of hope is a team of passionate people who care deeply.</p>
            </div>

            <div className="slider-container">
            <div 
                className="slider-track" 
                style={{ 
                transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
                gridTemplateColumns: `repeat(${teamMembers.length}, ${100 / itemsPerView}%)`
                }}
            >
                {teamMembers.map((member, index) => (
                <div key={index} className="team-card">
                    <div className="card-image" style={{ backgroundColor: member.bgColor }}>
                    <img src={member.image} alt={member.name} />
                    </div>
                    <h3 className="member-name">{member.name}</h3>
                    <p className="member-title">{member.title}</p>
                    <p className="member-description">{member.description}</p>
                </div>
                ))}
            </div>
            </div>

            <div className="controls">
            <button 
                className="control-btn" 
                onClick={handlePrev}
                disabled={currentIndex === 0}
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </button>
            <button 
                className="control-btn control-btn-next" 
                onClick={handleNext}
                disabled={currentIndex >= maxIndex}
            >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
            </button>
            </div>
            
        </div>
        <Footer/>
    </div>
    </>
  );
};

export default TeamMember;