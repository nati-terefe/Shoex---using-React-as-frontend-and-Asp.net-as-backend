import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import "./Cart.css"
import axios from 'axios';

const Cart = () => {
  
    
  const { username } = useParams();
  const [cartData, setCartData] = useState([]);
  const [cartId, setCartId] = useState(null);
  console.log('Username from URL:', username);

  useEffect(() => {
    // Fetch cart data based on the username
    if (username) {
      fetchCartData(username);
    }
  }, [username]);

  const fetchCartData = async (username) => {
    try {
      const response = await fetch(`http://localhost:5157/carts/user/${username}`);
      const data = await response.json();
      console.log('Cart Data:', data);

      // Set the cart data
      setCartData(data);
      
      if (data.length > 0) {
        setCartId(data[0].id); // Assuming the first cart is associated with the user
        setCartData(data);
      } else {
        setCartId(null);
        setCartData([]);
      }

    } catch (error) {
      console.error('Error fetching cart data:', error);
    }
  };

  const handleDelete = async (productId) => {
    // Placeholder for delete logic
    console.log(`Deleting product with ID ${productId}`);
    try {
      // Check if there's a cart associated with the user
      if (cartId) {
        // Make DELETE request to delete the entire cart
        await axios.delete(`http://localhost:5157/carts/${cartId}`);
        
        // Refresh cart data after deletion
        fetchCartData(username);
      } else {
        console.warn('No cart found for the user');
      }
    } catch (error) {
      console.error('Error deleting cart:', error);
    }
    
  };

  const [checkoutUrl, setCheckoutUrl] = useState(null);



  const handleBuy = async() => {
   
    console.log('Buying products');
    try {
      // Make a request to our Node.js server
      const response = await axios.post('http://localhost:5000/chapa-api', {
        price:500,
      });
      console.log(cartData.price)
      
      // Extract the checkoutUrl from the response
      const { checkoutUrl } = response.data;
  
      if (checkoutUrl) {
        // Open the checkout URL in a new tab
        window.open(checkoutUrl, '_blank');
        setCheckoutUrl(checkoutUrl);
      } else {
        console.error('Chapa API response does not contain checkout_url');
      }
    } catch (error) {
      console.error('Error calling the server:', error.message);
    }
  };

  return (
    <div className="cart-container">
    <div className="blur-layer"></div>
    <div className="cart-items">
      {cartData.map((item, index) => (
        <div key={item.productId} className="cart-item">
          <div className="item-image">
            <img src={item.imageurl} alt={item.name} className="cart-item-image" />
          </div>
          <div className="item-info">
            <h3>{item.name}</h3>
            <p>Quantity: {item.quantity}</p>
            <p>Price: {item.price}</p>
          </div>
          <div className="item-actions">
            <button className="cart-actions" onClick={() => handleDelete(item.id)}>
              Delete
            </button>
            <button className="cart-actions" onClick={handleBuy}>
              Buy
            </button>
          </div>
          {/* {index < cartData.length - 1 && <div className="separator"></div>} */}
        </div>
      ))}
    </div>
  </div>
      
  );

};


export default Cart;
