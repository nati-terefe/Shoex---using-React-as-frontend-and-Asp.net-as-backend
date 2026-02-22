// HomeProducts.jsx
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductList from './Productlist';

const HomeProducts = ({ username }) => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:5157/products');
        // Take only the first 3 products
        const limitedProducts = response.data.slice(0, 5);
        setProducts(limitedProducts);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchProducts();
  }, []);

  return <ProductList products={products} username={username} />;
};

export default HomeProducts;
