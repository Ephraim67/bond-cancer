// ChatList.js

import React, { useState } from 'react';
import Messaging from './Messaging';

const ChatListItem = ({ chat, onChatSelect }) => (
  <div className="chat-list-item" onClick={() => onChatSelect(chat)}>
    <img src={chat.profilePic || 'default-user.png'} alt={chat.name} className="profile-pic" />
    <div className="chat-info">
      <div className="chat-name">{chat.name}</div>
      <div className="chat-role">{chat.role}</div>
      <div className="chat-details">
        <span className="flag-icon">{chat.flag}</span>
        <span className="separator">|</span>
        <i className="fas fa-cross"></i> {/* Christian cross icon */}
        <span className="religion">{chat.religion}</span>
      </div>
    </div>
  </div>
);

const ChatList = ({ chats, onChatSelect }) => {
  const [activeTab, setActiveTab] = useState('My Match'); // 'Other Volunteers' or 'My Match'

  // Filter chats based on the active tab (mock logic)
  const filteredChats = chats.filter((chat, index) => {
    // For the mock, let's just show all for simplicity
    return true;
  });

  return (
    <div className="chat-list-panel">
      <Messaging/>
    </div>
  );
};

export default ChatList;