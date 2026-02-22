import React, { useState } from 'react';
import ShoeXChatbot from './Chatbot'; 
import bot from "../Components/Assets/chatbot_blue.png"


const ChatbotPopup = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChatbot = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className={`chatbot-popup ${isOpen ? 'open' : 'closed'}`}>
      {isOpen && <ShoeXChatbot />}
      <img src={bot} alt="Open Chat" className="toggle-button" onClick={toggleChatbot} />
    </div>
  );
};

export default ChatbotPopup;
