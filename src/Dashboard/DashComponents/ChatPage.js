// ChatPage.js

import React, { useState } from 'react';
import ChatList from './ChatList';
import ChatWindow from './ChatWindow.js';
import '../Dashboard.css'; // Import the CSS file

// Mock data based on the screenshot
const MOCK_CHATS = [
  { id: 1, name: 'Dr George Mike', role: 'Cancer Research Scientist', flag: 'English', religion: 'Christian', profilePic: '/path/to/dr_mike_1.jpg' },
  { id: 2, name: 'Dr George Mike', role: 'Cancer Research Scientist', flag: 'English', religion: 'Christian', profilePic: '/path/to/dr_mike_2.jpg' },
  { id: 3, name: 'Dr Mary Jokes', role: 'Cancer Research Scientist', flag: 'English', religion: 'Christian', profilePic: '/path/to/dr_jokes.jpg' },
  { id: 4, name: 'Dr Jenny Adams', role: 'Cancer Research Scientist', flag: 'English', religion: 'Christian', profilePic: '/path/to/dr_adams.jpg' },
  // ... potentially more chats
];

const MOCK_MESSAGES = [
  // Conversation with Dr Smith Jay (Oncologist)
  { id: 1, text: "We're at the Drunken Clam!", sender: 'User', timestamp: 'Dec 31, 2999 9:22 pm' },
  { id: 2, text: 'Be there in 10', sender: 'Dr Smith Jay', timestamp: 'Dec 31, 2999 9:22 pm' },
  { id: 3, text: 'Man, you...uh...you really disappeared on us.', sender: 'User', timestamp: 'Dec 31, 2999 9:22 pm' },
  { id: 4, text: 'Man, you...uh...you really disappeared on us.', sender: 'User', timestamp: 'Dec 31, 2999 9:22 pm' },
  { id: 5, text: "Shoot I'm sorry. I kind of cryogenically froze myself for 1000 years 🫠", sender: 'Dr Smith Jay', timestamp: 'Dec 31, 2999 9:22 pm' },
  { id: 6, text: "Shoot I'm sorry. I kind of cryogenically froze myself for 1000 years 🫠", sender: 'Dr Smith Jay', timestamp: 'Dec 31, 2999 9:22 pm' },
];

const ChatPage = () => {
  // State to manage the currently selected chat
  const [activeChat, setActiveChat] = useState({
    id: 1,
    name: 'Dr Smith Jay',
    role: 'Oncologist',
    profilePic: '/path/to/dr_smith_jay.jpg',
  });

  // State to manage messages for the active chat
  const [messages, setMessages] = useState(MOCK_MESSAGES);

  // A function to handle sending new messages (basic implementation)
  const handleSendMessage = (messageText) => {
    if (messageText.trim() === '') return;

    const newMessage = {
      id: messages.length + 1,
      text: messageText,
      sender: 'User', // Assuming the user is sending the message
      timestamp: new Date().toLocaleString(),
    };

    setMessages([...messages, newMessage]);
  };

  // Function to switch the active chat (for future expansion)
  const handleChatSelect = (chat) => {
    setActiveChat(chat);
    
  };

  return (
    <div className="chat-page-content">
      {/* The main chat window section */}
      <ChatWindow
        activeChat={activeChat}
        messages={messages}
        onSendMessage={handleSendMessage}
      />

      <ChatList chats={MOCK_CHATS} onChatSelect={handleChatSelect} />
    </div>
  );
};

export default ChatPage;