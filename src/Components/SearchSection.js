import React, { useState } from 'react';

export default function SearchSection() {
  const [query, setQuery] = useState('');

  const handleSubmit = () => {
    if (query.trim()) {
      console.log('Search query:', query);
      // Handle search logic here
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div className="container">
      <div className="search-wrapper">
        <div className="search-box">
          <svg className="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          
          <input
            type="text"
            placeholder="Search question"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            className="search-input"
          />
          
          <button 
            onClick={handleSubmit} 
            className="submit-button"
            aria-label="Submit search"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="22" y1="2" x2="11" y2="13"></line>
              <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
            </svg>
          </button>
        </div>
        <div className="gradient-line"></div>
      </div>

      <style>{`
        .container {
          width: 100%;
          max-width: 600px;
          margin: 0 auto;
          padding: 24px;
        }

        .search-wrapper {
          width: 100%;
        }

        .search-box {
          display: flex;
          align-items: center;
          background: white;
          border-radius: 50px;
          padding: 12px 20px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          gap: 12px;
        }

        .search-icon {
          color: #9ca3af;
          flex-shrink: 0;
        }

        .search-input {
          flex: 1;
          border: none;
          outline: none;
          font-size: 16px;
          color: #374151;
          background: transparent;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        }

        .search-input::placeholder {
          color: #9ca3af;
        }

        .submit-button {
          background: #3b82f6;
          border: none;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          cursor: pointer;
          flex-shrink: 0;
          transition: background 0.2s ease, transform 0.1s ease;
          padding: 0;
        }

        .submit-button:hover {
          background: #2563eb;
        }

        .submit-button:active {
          transform: scale(0.95);
        }

        .gradient-line {
          height: 3px;
          background: linear-gradient(
            to right,
            #8b5cf6,
            #3b82f6,
            #06b6d4,
            #10b981
          );
          margin-top: 16px;
          border-radius: 2px;
        }
      `}</style>
    </div>
  );
}