
import React, { useEffect, useState, Link } from 'react';
import { useParams,useNavigate } from 'react-router-dom';
import axios from 'axios';
import './Productdetail.css';
import Navbar from '../Components/Navbar/Navbar';
import { alpha } from '@mui/material';
import rating from '../Components/Assets/rating.png'
import login from '../Components/Assets/login.png'
import back from '../Components/Assets/back.png'
import logo from '../Components/Assets/logo.png';
const ProductDetail = () => {
  const { username, id } = useParams();
  const [productDetails, setProductDetails] = useState(null);
  const [userData, setUserData] = useState(null);
  const [selectedSize, setSelectedSize] = useState(''); // selected shoe size
  const [activeTab, setActiveTab] = useState('review');
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
    const fetchProductDetails = async () => {
      try {
        const response = await axios.get(`http://localhost:5157/products/${id}`);
        setProductDetails(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchProductDetails();
  }, [id]);

  const handleSizeChange = (e) => {
    setSelectedSize(e.target.value);
  };
  const handleTabSwitch = (tab) => {
    setActiveTab(tab);
  };
  const handleCommentSubmit = () => {
    // ... Existing logic to handle comment submission ...

    // Display an alert when the comment is added
    alert('Comment added!');
  };
  const [checkoutUrl, setCheckoutUrl] = useState(null);

  const handleBuyClick = async () => {
    if (!username || username === 'undefined'|| username === 'null') {
      // If username is not present, show a message box
      alert('You must log in to buy');
      // You can also navigate to the login page or handle it in another way
      // navigate('/login');
      // return;
    }
    else{
    try {
      // Make a request to our Node.js server
      const response = await axios.post('http://localhost:5000/chapa-api', {
        price: productDetails.price-20,
      });
      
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
  }
  };





  
  const handleCartClick  = async () =>{
    console.log('cart button clicked!');
    console.log(productDetails.name)
    if (!username || username === 'undefined'|| username === 'null') {
      // If username is not present, show a message box
      alert('You must log in to add to Cart');
      // You can also navigate to the login page or handle it in another way
      // navigate('/login');
      // return;
    }
    else{
   
   const userresponse = await fetch(`http://localhost:5157/login/${username}`);
   const userData = await userresponse.json(); // Parse the JSON data
 // Check if the username exists
   if (userData) {
    
    const cartData = {
       // Replace with the actual user password or handle it securely
      name: productDetails.name,
      quantity: 1, // Assuming the default quantity is 1, you can adjust this as needed
      productcategory: productDetails.productcategory,
      price: productDetails.price,
      imageurl: productDetails.imageurl,
      username: username,
      password:userData.passwordHash,
    };
    console.log('password',userData.PasswordHash)
    //  'clientPasswordHash'
    console.log('Cart Data:', cartData);
    alert("Item added to cart")

    try {
      // Make a POST request to the server to add the item to the cart
      const response = await axios.post('http://localhost:5157/carts', cartData);

      // Handle the response as needed
      console.log('Item added to cart:', response.data);
    // navigate('/cart');
    } catch (error) {
      console.error('Error adding item to cart:', error);
    }
   
  };
    }
  }
  const fakeComments = [
    { name: 'Nati', comment: 'Great quality! Love these shoes.' },
    { name: 'Nahom', comment: 'Comfortable and stylish. Perfect fit!' },
    { name: 'Sami', comment: 'Excellent product. Fast delivery.' },
    { name: 'Teme', comment: 'Impressed with the design and durability.' },
    { name: 'Mike ', comment: 'Highly recommended. Will buy again.' },
  ];


  return (
    <div className='checkout-body'>
        {/* <Navbar/> */}
        
      {!username || username === 'undefined'|| username === 'null'? (
        <img className="loginpic" src={login} alt="" onClick={() => navigate(`/login`)}/>
       
      ) : (
        <img className="loginpic" src="" alt="" onClick={() => navigate(`/login`)} />
          
      
      )}
      
      {username && (
        <img
          className="back"
          src={logo}
          alt=""
          onClick={() => navigate(username ? `/productpage/${username}` : '/productpage')}
        />
      )}
      
      <h2 className='checkout-label'>Check out Page</h2> 
      {productDetails && (
        <>
          <p className='checkout-name'style={{ 
      fontFamily: 'Arial, sans-serif',padding: '20px',borderRadius: '8px',marginLeft:'790px',fontSize:'19px'}}>{productDetails.name}</p>
      
          <p className='checkout-description'style={{  fontFamily: 'Open Sans, Arial, sans-serif',fontSize: '1rem', color: '#555',marginLeft:'810px',marginTop:'10px'}} > {productDetails.description}</p>
          <p className='checkout-price' style={{fontFamily: 'Roboto, Arial, sans-serif', fontSize: '1.2rem',color: '#007bff',marginBottom: '8px',fontWeight: 'bold',marginLeft:'815px'}} >${productDetails.price-20}</p>
          <p className='discount-price' style={{fontFamily: 'Roboto, Arial, sans-serif', fontSize: '1.2rem',color: 'red',fontWeight: 'bold',textDecoration:'line-through'}} >${productDetails.price}</p>
          <img className='product-image' src={productDetails.imageurl} alt={productDetails.name} />
          <div className="product-images">
            <img className='product-image2' src={productDetails.imageurl} alt={productDetails.name} />
            <img className='product-image3' src={productDetails.imageurl} alt={productDetails.name} />
            <img className='product-image4' src={productDetails.imageurl} alt={productDetails.name} />
            <img className='product-image5' src={productDetails.imageurl} alt={productDetails.name} />
          </div>

          <div className="size-dropdown">
            <label html For="shoe-size">Select Size:</label>
            <select id="shoe-size" value={selectedSize} onChange={handleSizeChange}>
              <option value="">-- Select Size --</option>
              {Array.from({ length: 16 }, (_, i) => i + 30).map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>
        </>
      )}
      <div className='allbuttons'>
      <button className='checkout-buy' onClick={handleBuyClick} >Buy</button>
      <button className='checkout-cart'onClick={handleCartClick} >Add to cart</button>
      </div>
      <div className='button-colors'>
      <button style={{  backgroundColor: '#ffffff', }}>.</button>
      <button style={{  backgroundColor: '#e74c3c' }}>.</button>
      <button style={{  backgroundColor: '#000000' }}>.</button>
      <button style={{  backgroundColor: '#2ecc71' }}>.</button>
      <button style={{ backgroundColor: '#e91e63' }}>.</button>
      <button style={{  backgroundColor: '#3498db' }}>.</button>
      <button style={{  backgroundColor: '#f1c40f' }}>.</button>
    </div>
    <img className='rating'src={rating} alt="" />
    {/* <Link></Link> */}
        {/* <img className="login" src={login} alt="" />
        <img className="back" src={back} alt="" /> */}
    {/* to={`/login`}  */}

  

   {/* Tabs */}
   <div className="tabs">
   <div
        className={`tab ${activeTab === 'review' ? 'active' : ''}`}
        onClick={() => handleTabSwitch('review')}
      >
          Review
        </div>
        <div
          className={`tab ${activeTab === 'comment' ? 'active' : ''}`}
          onClick={() => handleTabSwitch('comment')}
        >
          Leave Comment
        </div>
      </div>

      {/* Review and Leave Comment Tabs Content */}
      <div className={`review-tab ${activeTab === 'review' ? 'show-tab' : ''}`}>
        {fakeComments.map((fakeComment, index) => (
          <div key={index} className="comment">
            <strong>{fakeComment.name}:</strong> {fakeComment.comment}
          </div>
        ))}
      </div>

      <div className={`leave-comment-tab ${activeTab === 'comment' ? 'show-tab' : ''}`}>
        <p>
          Leave your comment below:
        </p>
        {/* Add a form for leaving comments */}
        <form>
          <textarea
            placeholder="Type your comment here..."
            rows="4"
            cols="50"
          ></textarea>
          <button type="submit" onClick={handleCommentSubmit} >Submit Comment</button>
        </form>
      </div>

   






    </div>
  );
};

export default ProductDetail;
