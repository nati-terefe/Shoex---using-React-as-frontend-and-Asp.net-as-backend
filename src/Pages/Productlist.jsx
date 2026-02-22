// ProductList.jsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Productlist.css'

const ProductList = ({ products, username}) => {
  console.log('Filtered Products:', products);

  return (
    <div className="shoe-list">
      {products.map(product => (
        <Link to={`/product-detail/${username}/${product.id}`}  key={product.id} className="product-link"> 
          {/* */}
          {/* <div className="shoe-item"></div> */}
          <div className="shoe-item">
            <img src={product.imageurl} alt={product.name} />
            <div className="shoe-details">
              <h3>{product.name}</h3>
              <p>${product.price}</p>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default ProductList;
