import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductList from './Productlist';
import FilterButtons from './Filterbuttons';
import './Productpage.css'
import Navbar from '../Components/Navbar/Navbar';
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useLocation, Link } from "react-router-dom";

const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [filteredCategory, setFilteredCategory] = useState('all');
  const [filteredColor, setFilteredColor] = useState('all');
  const [filteredShoestype, setFilteredShoestype] = useState('all');
  const location = useLocation();
  const navigate = useNavigate();

  const params = new URLSearchParams(location.search);
  const { username } = useParams();

  console.log("Username from URL:", username)


  useEffect(() => {
    const fetchProducts = async () => {
      try {
        let apiUrl = `http://localhost:5157/products/filtered?category=${filteredCategory}&color=${filteredColor}&shoestype=${filteredShoestype}`;
        
        const response = await axios.get(apiUrl);
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchProducts();
  }, [filteredCategory, filteredColor, filteredShoestype]);

  const handleFilterChange = (filter) => {
    if (filter === 'all') {
      setFilteredCategory('all');
      setFilteredColor('all');
      setFilteredShoestype('all');
    } else if (['male', 'female', 'accessories'].includes(filter)) {
      setFilteredCategory(filter);
    } else if (['red', 'black', 'blue','pink','white','green'].includes(filter)) {
      setFilteredColor(filter);
    } else {
      setFilteredShoestype(filter);
    }
  };

  return (
    <div className="product-page">
      <Navbar username={username} />
      <div className="login">
        {!username || username === 'undefined'|| username === 'null'? (
         <div>
         <p className="username2"></p>
         <button className="logbutton2" onClick={() => navigate("/login")}>
           Login
         </button>
       </div>
        ) : (
        <div>
        <p className="username1"></p>
        <button className="logbutton1" onClick={() => navigate("/login")}>
        Logout
        </button>
        </div>
        )}
      </div>
      <FilterButtons onFilterChange={handleFilterChange} />
      <div className="shoescontain">
      <ProductList products={products} username={username} />
      </div>
    </div>
  );
};

export default ProductPage;
