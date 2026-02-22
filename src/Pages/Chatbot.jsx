import React, { Component } from 'react';
import './Chatbot.css'; 

class ShoeXChatbot extends Component {
  constructor(props) {
    super(props);

//The component state includes an array of messages, representing the chat history. It starts with an initial greeting from the bot.
// newMessage is a state variable to track the user's input in the input field.
    this.state = {
      messages: [
        { id: 1, text: "Hi! I'm ShoeX Bot. How can I assist you today?" }
      ],
      newMessage: '',
    };
  }
//   handleMessageChange: Updates newMessage in the state as the user types in the input field.
//   handleMessageSubmit: Triggers when the user sends a message. It adds the user's message to the messages array 
// and resets newMessage. It then calls handleBotResponse to generate a bot response.
  handleMessageChange = (event) => {
    this.setState({ newMessage: event.target.value });
  };

  handleMessageSubmit = () => {
    const { messages, newMessage } = this.state;
    const trimmedMessage = newMessage.trim();
    
    if (trimmedMessage !== '') {
      const newMessageObj = { id: messages.length + 1, text: trimmedMessage, isUser: true };
    //   This ensures that user messages are marked with isUser: true in the messages array. 
    // The isUser property is used in the rendering part to apply different styles to user and bot messages.
      this.setState({
        messages: [...messages, newMessageObj],
        newMessage: '',
      });
      this.handleBotResponse(trimmedMessage);
    }
  };
//   handleBotResponse takes the user's message as input and generates an appropriate bot response.
//   The logic checks for keywords like 'sell,' 'color,' 'shoe types,' and 'products' in the user's message..
//   It then constructs a bot response based on the detected keyword and adds it to the messages array.
  handleBotResponse = (userMessage) => {
    // Customize the logic to generate bot responses based on user input
    let botResponse = '';

    // Sample logic for different user queries
    if (userMessage.toLowerCase().includes('sell')) {
      botResponse = "We sell popular brands like Nike, Adidas, Puma, and more.";
    } else if (userMessage.toLowerCase().includes('color')) {
      botResponse = "Our shoes are available in green, white, black, pink, and various other colors.";
    } else if (userMessage.toLowerCase().includes('shoe')) {
      botResponse = "We offer a variety of shoes types, including basketball, football, running, and tennis shoes.";
    } else if (userMessage.toLowerCase().includes('product')) {
      botResponse = "We sell men's and women's shoes, as well as accessories like socks and water Bottle.";
    } else if (userMessage.toLowerCase().includes('buy')) {
        botResponse = "Our best sellers are: Nike Retro 1, Nike Airforce and Nike Retro 11.";
    }else if (userMessage.toLowerCase().includes('order')) {
        botResponse = "Send us your order information in our contact us page.";
    } else if (userMessage.toLowerCase().includes('owner') ){
        botResponse = "Shoex Ltd";
    } else if (userMessage.toLowerCase().includes('price') ){
        botResponse = "Our average price is $250";
    } else if (userMessage.toLowerCase().includes('hi')) {
        botResponse = "What can I help you?";
    } else if (userMessage.toLowerCase().includes('hey')) {
        botResponse = "What can I help you?";
    } else if (userMessage.toLowerCase().includes('hello')) {
        botResponse = "What can I help you?";
    }else {
      botResponse = "I'm sorry, I didn't understand that. Please feel free to ask another question.";
    }

    const newMessageObj = { id: this.state.messages.length + 1, text: botResponse, isUser: false };

    
    setTimeout(() => {
      this.setState({
        messages: [...this.state.messages, newMessageObj],
      });
    }, 1000);
  };

  render() {
    const { messages, newMessage } = this.state;
    // The render method displays the chat interface.
    // It maps through the messages array, applying styles based on whether the message is from the user or the bot.
    // The input field allows the user to type messages, and a "Send" button triggers the handleMessageSubmit method.
    return (
      <div className="chatbot-container">
        <div className="chatbot-messages">
          {messages.map(message => (
            <div key={message.id} className={message.isUser ? 'user-message' : 'bot-message'}>
              {message.text}
              {/* user messages are given the class user-message and bot messages are given the class bot-message */}
            </div>
          ))}
        </div>
        <div className="chatbot-input">
          <input
            type="text"
            placeholder="Type your message..."
            value={newMessage}
            onChange={this.handleMessageChange}
          />
          <button onClick={this.handleMessageSubmit}>Send</button>
        </div>
      </div>
    );
  }
}

export default ShoeXChatbot;
