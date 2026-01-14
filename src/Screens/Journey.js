import React, { useState } from 'react';
import Header from '../Components/Header';
import Footer from '../Components/Footer';
import { Link } from 'react-router-dom';
import { MdKeyboardArrowRight } from "react-icons/md";

const Journey = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);

  const survivors = [
    {
      id: 1,
      name: 'Central',
      category: 'Survivors and families',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      name: 'Mercy',
      category: 'Survivors and families',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      name: 'Cheryl',
      category: 'BMT Survivors and family',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=300&fit=crop'
    },
    {
      id: 4,
      name: 'Central',
      category: 'Survivors and families',
      image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=300&fit=crop'
    },
    {
      id: 5,
      name: 'Cheryl',
      category: 'Survivors and families',
      image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=300&fit=crop'
    },
    {
      id: 6,
      name: 'Cheryl',
      category: 'Survivors and families',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop'
    },
    {
      id: 7,
      name: 'Central',
      category: 'Survivors and families',
      image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=300&fit=crop'
    },
    {
      id: 8,
      name: 'Cheryl',
      category: 'Survivors and families',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop'
    },
    {
      id: 9,
      name: 'Beverly',
      category: 'Survivors and families',
      image: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=400&h=300&fit=crop'
    },
    {
      id: 10,
      name: 'Central',
      category: 'Survivors and families',
      image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=400&h=300&fit=crop'
    },
    {
      id: 11,
      name: 'Cheryl',
      category: 'Survivors and families',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop'
    },
    {
      id: 12,
      name: 'Beverly',
      category: 'Survivors and families',
      image: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=400&h=300&fit=crop'
    }
  ];

  const handleVideoClick = (survivor) => {
    setSelectedVideo(survivor);
  };

  const closeModal = () => {
    setSelectedVideo(null);
  };

  return (
    <>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: Arial, sans-serif;
          background-color: #f5f5f5;
        }

        .survivor-journeys {
          max-width: 1200px;
          margin: 0 auto;
          padding: 40px 20px;
        }

        .header {
          text-align: center;
          margin-bottom: 40px;
          padding: 0 20px;
        }

        .header h1 {
          font-size: 32px;
          font-weight: bold;
          color: #333;
          margin-bottom: 10px;
          letter-spacing: 1px;
        }

        .header p {
          font-size: 14px;
          color: #666;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.6;
        }

        .grid-container {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 20px;
          padding: 0 10px;
        }

        .card {
          background: white;
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .card:hover {
          transform: translateY(-5px);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
        }

        .image-container {
          position: relative;
          width: 100%;
          padding-top: 75%;
          overflow: hidden;
          background-color: #e0e0e0;
        }

        .image-container img {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .play-button {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 60px;
          height: 60px;
          background-color: rgba(255, 255, 255, 0.95);
          border: none;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #0d8bff;
          transition: all 0.3s ease;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        }

        .play-button:hover {
          background-color: #333;
          color: white;
          transform: translate(-50%, -50%) scale(1.1);
        }

        .play-button svg {
          margin-left: 3px;
        }

        .card-content {
          padding: 15px;
        }

        .card-content h3 {
          font-size: 18px;
          color: #333;
          margin-bottom: 5px;
          font-weight: 600;
        }

        .card-content p {
          font-size: 13px;
          color: #666;
          line-height: 1.4;
        }

        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background-color: rgba(0, 0, 0, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 20px;
        }

        .modal-content {
          background: white;
          border-radius: 12px;
          padding: 30px;
          max-width: 800px;
          width: 100%;
          position: relative;
          max-height: 90vh;
          overflow-y: auto;
        }

        .close-button {
          position: absolute;
          top: 15px;
          right: 15px;
          background: none;
          border: none;
          font-size: 36px;
          cursor: pointer;
          color: #666;
          line-height: 1;
          transition: color 0.3s ease;
        }

        .close-button:hover {
          color: #333;
        }

        .modal-content h2 {
          color: #333;
          margin-bottom: 20px;
          font-size: 28px;
        }

        .video-placeholder {
          background-color: #f0f0f0;
          padding: 60px 40px;
          border-radius: 8px;
          text-align: center;
          color: #666;
        }

        .video-placeholder p {
          margin-bottom: 10px;
          font-size: 16px;
        }

        .video-info {
          color: #2196F3;
          font-weight: 600;
        }

        @media (max-width: 768px) {
          .header h1 {
            font-size: 24px;
          }

          .header p {
            font-size: 13px;
          }

          .grid-container {
            grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
            gap: 15px;
          }

          .modal-content {
            padding: 20px;
          }

          .modal-content h2 {
            font-size: 22px;
          }

          .video-placeholder {
            padding: 40px 20px;
          }
        }
      `}</style>
      <div>

        <Header/>

        <div className='resource-direction'>
          <div className='resource-direction-c'>
            <div>
              <Link to='/'>Resources </Link>
              <MdKeyboardArrowRight />
              <p>Videos</p>
            </div>

            <button>Share Story</button>
          </div>

        </div>

        <div className="survivor-journeys">
          <div className="header">
            <h1>SURVIVOR JOURNEYS</h1>
            <p>Numbers only tell part of the story. Meet the people who are living proof of our mission.</p>
          </div>

          <div className="grid-container">
            {survivors.map((survivor) => (
              <div key={survivor.id} className="card">
                <div className="image-container">
                  <img src={survivor.image} alt={survivor.name} />
                  <button 
                    className="play-button"
                    onClick={() => handleVideoClick(survivor)}
                    aria-label="Play video"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M8 5v14l11-7z" fill="currentColor"/>
                    </svg>
                  </button>
                </div>
                <div className="card-content">
                  <h3>{survivor.name}</h3>
                  <p>{survivor.category}</p>
                </div>
              </div>
            ))}
          </div>

          {selectedVideo && (
            <div className="modal-overlay" onClick={closeModal}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="close-button" onClick={closeModal}>×</button>
                <h2>{selectedVideo.name}'s Story</h2>
                <div className="video-placeholder">
                  <p>Video player would be embedded here</p>
                  <p className="video-info">Category: {selectedVideo.category}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <Footer/>
      </div>
    </>
  );
};

export default Journey;