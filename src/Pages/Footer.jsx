import React from 'react';
import './Footer.css';
import instagram from '../Components/Assets/instagram.png';
import twit from '../Components/Assets/twitter.png';
import linkedin from '../Components/Assets/linkedin.png';

const Footer = () => {
  return (
    <div className='footer'>
    <ul className="footerlink">
      <div className="footer-section">
        <div className="footer-title">Products</div>
        <li className='footer-link'>Men</li>
        <li className='footer-link'>Women</li>
        <li className='footer-link'>Accessories</li>
      </div>
      <div className="footer-section">
        <div className="footer-title">Information</div>
        <li className='footer-link'>Showcase</li>
        <li className='footer-link'>FAQ</li>
        <li className='footer-link'>Contact us</li>
        <li className='footer-link'>About us</li>
      </div>
      <div className="footer-section">
        <div className="footer-title">Follow Us</div>
        <div className="social">
          <img className='social-icon' src={instagram} alt='Instagram'/>
          <img className='social-icon' src={twit} alt='Twitter'/>
          <img className='social-icon' src={linkedin} alt='LinkedIn'/>
        </div>
      </div>
    </ul>
  </div>
  
  );
}

export default Footer;
