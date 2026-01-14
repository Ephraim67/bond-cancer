import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      <style>{`
        .chat-widget-container {
          position: fixed;
          bottom: 30px;
          right: 30px;
          z-index: 9999;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
        }

        .chat-button {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: linear-gradient(135deg, #005fd1 0%, #FF88C4 100%);
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px #005fd1;
          transition: all 0.3s ease;
          position: relative;
        }

        .chat-button:hover {
          transform: scale(1.1);
          box-shadow: 0 6px 20px #005fd1;
        }

        .chat-button:active {
          transform: scale(0.95);
        }

        .chat-button svg {
          color: white;
        }

        .pulse-ring {
          position: absolute;
          width: 100%;
          height: 100%;
          border-radius: 50%;
          border: 3px solid #005fd1;
          animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
          opacity: 0;
        }

        @keyframes pulse {
          0% {
            transform: scale(1);
            opacity: 1;
          }
          100% {
            transform: scale(1.5);
            opacity: 0;
          }
        }

        .chat-popup {
          position: absolute;
          bottom: 80px;
          right: 0;
          width: 320px;
          background: white;
          border-radius: 16px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
          overflow: hidden;
          transform-origin: bottom right;
          animation: popIn 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
        }

        @keyframes popIn {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        .chat-header {
          background: linear-gradient(135deg, #005fd1 0%, #FF88C4 100%);
          color: white;
          padding: 20px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .chat-header h3 {
          margin: 0;
          font-size: 18px;
          font-weight: 600;
        }

        .close-button {
          background: transparent;
          border: none;
          cursor: pointer;
          color: white;
          padding: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          transition: background 0.2s;
        }

        .close-button:hover {
          background: rgba(255, 255, 255, 0.2);
        }

        .chat-body {
          padding: 30px 20px;
          text-align: center;
          background: linear-gradient(180deg, #f8f9ff 0%, #ffffff 100%);
        }

        .coming-soon-icon {
          width: 80px;
          height: 80px;
          margin: 0 auto 20px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: bounce 2s infinite;
        }

        @keyframes bounce {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .coming-soon-icon svg {
          color: white;
        }

        .chat-body h4 {
          margin: 0 0 10px 0;
          font-size: 20px;
          color: #1f2937;
          font-weight: 700;
        }

        .chat-body p {
          margin: 0;
          color: #6b7280;
          font-size: 14px;
          line-height: 1.6;
        }

        .notify-button {
          margin-top: 20px;
          padding: 12px 24px;
          background: linear-gradient(135deg, #005fd1 0%, #FF88C4 100%);
          color: white;
          border: none;
          border-radius: 25px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 4px 12px #005fd1;
        }

        .notify-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px #005fd1;
        }

        .notify-button:active {
          transform: translateY(0);
        }

        @media (max-width: 768px) {
          .chat-widget-container {
            bottom: 20px;
            right: 20px;
          }

          .chat-popup {
            width: calc(100vw - 40px);
            right: -10px;
          }

          .chat-button {
            width: 56px;
            height: 56px;
          }
        }
      `}</style>

      <div className="chat-widget-container">
        {isOpen && (
          <div className="chat-popup">
            <div className="chat-header">
              <h3>Chat Support</h3>
              <button className="close-button" onClick={toggleChat}>
                <X size={20} />
              </button>
            </div>
            <div className="chat-body">
              <div className="coming-soon-icon">
                <MessageCircle size={40} />
              </div>
              <h4>Coming Soon!</h4>
              <p>
                We're working hard to bring you an amazing chat experience. 
                Stay tuned for updates!
              </p>
              <button className="notify-button">
                Notify Me
              </button>
            </div>
          </div>
        )}

        <button className="chat-button" onClick={toggleChat}>
          <div className="pulse-ring"></div>
          {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
        </button>
      </div>
    </>
  );
}