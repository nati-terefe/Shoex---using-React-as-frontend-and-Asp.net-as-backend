import React, { useState } from 'react';
import axios from 'axios';


const EmailVerification = () => {
  const [verificationCode, setVerificationCode] = useState('');
  const [userInput, setUserInput] = useState('');
  const [verificationStatus, setVerificationStatus] = useState('');

  const handleSendVerification = async () => {
    try {
      // Make a request to your email server
      const response = await axios.post('http://localhost:5001/send-email', {
        email: 'place@gmail.com', // Replace with the recipient's email
      });

      // Extract the verification code from the response
      const { verificationCode } = response.data;

      // Set the verification code in the React state
      setVerificationCode(verificationCode);
      setVerificationStatus('Verification code sent successfully.');
    } catch (error) {
      console.error('Error calling the email server:', error.message);
    }
  };

  const handleVerifyCode = () => {
    if (userInput === verificationCode) {
      setVerificationStatus('Verification successful!');
    } else {
      setVerificationStatus('Verification code is incorrect. Please try again.');
    }
  };

  return (
    <div>
      <button onClick={handleSendVerification}>Send Verification Email</button>
      <p>Verification Code: {verificationCode}</p>
      <input
        type="text"
        placeholder="Enter Verification Code"
        value={userInput}
        onChange={(e) => setUserInput(e.target.value)}
      />
      <button onClick={handleVerifyCode}>Verify Code</button>
      <p>{verificationStatus}</p>
    </div>
  );
};

export default EmailVerification;
