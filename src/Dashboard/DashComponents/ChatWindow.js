// ChatWindow.js

import React, { useState, useEffect, useRef } from 'react';
import ellipse from "../../Assets/Ellipse 31.png";
import { IoMdInformationCircleOutline } from "react-icons/io";
import { IoCallOutline } from "react-icons/io5";
import { BsCameraVideo } from "react-icons/bs";
import { GoSmiley } from "react-icons/go";
import { MdOutlineAttachment } from "react-icons/md";
import { IoMicOutline } from "react-icons/io5";
import { RiVoiceprintLine } from "react-icons/ri";
import { IoIosHeart } from "react-icons/io";




const MessageBubble = ({ message }) => {
  const isUser = message.sender === 'User';
  return (
    <div className={`message-container ${isUser ? 'user-message' : 'other-message'}`}>
        {message.text.includes('disappeared on us') && <div className="reply-indicator">You replied to their story</div>}
      <div className="message-bubble">
        {message.text}
        {/* Placeholder for the heart icon on user's messages */}
        {isUser && <span className="message-like-icon"><IoIosHeart className='love'/></span>}
        {/* Placeholder for the 'You replied to their story' text */}
        
      </div>
      {/* Only show timestamp if it's the specific date shown in the screenshot */}
      {message.timestamp.includes('Dec 31, 2999') && <div className="message-timestamp">{message.timestamp.split(', ')[1]}</div>}
    </div>
  );
};

const ChatWindow = ({ activeChat, messages, onSendMessage }) => {
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef(null);

  // Scroll to the bottom whenever messages update
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputText.trim()) {
      onSendMessage(inputText);
      setInputText('');
    }
  };

  return (
    <div className="chat-window">
      {/* Chat Header (Dr Smith Jay) */}
      <div className="chat-header">
        <img src={ellipse || 'default-user.png'} alt={activeChat.name} className="chat-header-pic" />
        <div className="chat-header-info">
          <div className="chat-header-name">{activeChat.name}</div>
          <div className="chat-header-role">{activeChat.role}</div>
        </div>
        <div className="chat-header-actions">
          < IoMdInformationCircleOutline className="fas fa-info-circle"/>
          <BsCameraVideo className="fas fa-ellipsis-v"/>
          < IoCallOutline className="fas fa-info-circle"/>
        </div>
      </div>
      <div className="chat-window-content">
        {/* Date Separator (Only for the screenshot date) */}
        <div className="date-separator">December 31, 2999 9:22 pm</div>

        {/* Message List */}
        <div className="message-list">
          {messages.map((message) => (
            <MessageBubble key={message.id} message={message} />
          ))}
          <div ref={messagesEndRef} /> {/* For auto-scrolling */}
        </div>

        {/* Message Input Area */}
        <form className="message-input-form" onSubmit={handleSubmit}>
          <div className="input-actions-left">
            <GoSmiley className="far fa-smile"/> 
            <MdOutlineAttachment className="far fa-image"/> {/* Image icon */}
          </div>
          <input
            type="text"
            placeholder="Type a message"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="message-input-field"
          />
          <div className="input-actions-right">
            <IoMicOutline className="fas fa-microphone"/> 
            <RiVoiceprintLine className="fas fa-volume-up"/> {/* Volume/sound icon */}
            {/* The send button can be integrated into the form submit */}
          </div>
        </form>
      </div>
    </div>
  );
};

export default ChatWindow;