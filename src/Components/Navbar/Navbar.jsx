import React, { useState, useEffect } from 'react';
import './Navbar.css';
import cart from '../Assets/shopping-cart.png';
import Blackside from '../Assets/black-side.png'
import logo from '../Assets/logo.png';
import user from '../Assets/user.png';
import login from '../Assets/login.png'
import user2 from '../Assets/whitelogin.png'
import menu from '../Assets/menu.png'
import { Link } from 'react-router-dom';

function Navbar({ username }) {
  const [menu, setMenu] = useState("menu");
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    // Fetch cart data based on the username if it's there or not
    if (username) {
      fetchCartData(username);
    } else {
      // If there is no username, reset the cart count
      setCartCount(0);
    }
  }, [username]);

  const fetchCartData = async (username) => {
    try {
      const response = await fetch(`http://localhost:5157/carts/user/${username}`);
      const data = await response.json();

      // Set the cart count based on the length of the returned data
      setCartCount(data.length);
    } catch (error) {
      console.error('Error fetching cart data:', error);
    }
  };
  const handleShowcaseClick = () => {
    const showcaseHtmlPath = '/showcase.html';
    window.open(showcaseHtmlPath, '_blank');
  };
  return (
    <div className='navbar'>
      <div className="navlogo">
        <Link to="/"><img src={logo} alt="" /></Link>
      </div>
      <ul className="navmenu">
        <li onClick={() => { setMenu("men") }}>
          {/* we used it so we can have white for the index page and white for the rest of the pages */}
          <Link to={username ? `/men/${username}` : '/men'} style={{ color: window.location.pathname === '/' ? 'white' : 'yourDefaultColor' }}>Men</Link> {menu === "men" ? <hr /> : <></>}
        {/* it means pass /men and username otherwise use only /men used to prevent null and undefined */}
        </li>
        <li onClick={() => { setMenu("female") }}>
          <Link to={username ? `/women/${username}`: '/women' }style={{ color: window.location.pathname === '/' ? 'white' : 'yourDefaultColor' }} >Women</Link> {menu === "female" ? <hr /> : <></>}
        </li>
        <li onClick={() => { setMenu("accessories") }}style={{ color: window.location.pathname === '/' ? 'white' : 'yourDefaultColor' }} >
           <Link to={username ? `/accessories/${username}`: '/accessories'}>Accessories </Link>{menu === "accessories" ? <hr /> : <></>}</li>
       
       
           <li onClick={() => {setMenu("showcase"); handleShowcaseClick(); }}
          style={{color: window.location.pathname === '/' ? 'white' : 'yourDefaultColor',}}>Showcase
          {menu === "showcase" ? <hr /> : <></>} </li>
         </ul>
      <div className="nav-login-cart">
      {!username || username === 'undefined'|| username === 'null'? (
      <Link to={`/login`} >
      <img className="login" src={login} alt="" />
    </Link>
     ) : (
      
      <Link to={`/Editprofile/${username}`}>
  
      <img className="user" src={window.location.pathname === '/' ? user2 : user } alt=""  />
    
     </Link>
    
      )}
        
        {!username || username === 'undefined'|| username === 'null' ?(
          <img className="logos" src={window.location.pathname === '/' ? Blackside : cart } alt="" />
        ) : (
          <Link to={`/Cartpage/${username}`}>
          <img className="logos" src={window.location.pathname === '/' ? Blackside : cart } alt="" />
          
        </Link>
        )}
        <div className="nav-cart-count">{cartCount}</div>
      </div>
    </div>
  );
}

export default Navbar;
