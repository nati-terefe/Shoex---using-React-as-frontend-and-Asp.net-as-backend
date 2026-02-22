import React from 'react'
import { useNavigate } from 'react-router-dom';
import bgmen from '../Components/Assets/bgmen.jpg'
import bgwomen from '../Components/Assets/bgwomen.jpg'
import showcase from '../Components/Assets/showcase2.png'
import accessories from '../Components/Assets/pexels-mikhail-nilov-6740823.jpg'
import './button.css'

const Buttons = ( {username} ) => {

  const navigate = useNavigate();

  const handleButtonshowClick = (path) => {
    const showcaseHtmlPath = '/showcase.html';
    window.open(showcaseHtmlPath, '_blank');
  };
  const handleButtonClick = (path) => {
    // Navigate to the specified path
    navigate(path);
  };
  return (
   
    <div className='main'>

    <div className="title">
      <p>Top picks</p> </div>

        <div className="shop"> 
        <button onClick={() => handleButtonClick(username ? `/Productpage/${username}`: '/Productpage')}>Shop</button>
        </div>
        {/* username ? `/Productpage/${username}`: '/Productpage' */}

        <div className="showcase"> 
        <img src={showcase} alt=""/>
        <button onClick={handleButtonshowClick}>Showcase</button>
        </div>

        <div className="men">
        <img src={bgmen} alt=""/>
         <button onClick={() => handleButtonClick(username ? `/Men/${username}`: '/Men')} >Men</button>
         </div>

        <div className="women">  
        <img src={bgwomen} alt=""/>
        <button onClick={() => handleButtonClick(username ? `/Women/${username}`: '/Women')}>Women</button>
        </div>

<div className="accessories">
<img src={accessories} alt=""/>
<button onClick={() => handleButtonClick(username ? `/Accessories/${username}`: '/Accessories/')}>Accessories</button>

</div>
        
      
    
        
       
       
      
        
       
    </div>
  )
}

export default Buttons;