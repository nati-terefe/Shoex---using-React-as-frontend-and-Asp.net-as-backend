import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Allproduct.css';

const ProductPage = () => {
  const [products, setProducts] = useState([]);
// we Used the useState and useEffect hooks to manage the state of the component. 
// products is a state variable that will hold the array of products fetched from the server.
// useEffect hook to fetch the products from the server when the component mounts
//  ([] as the dependency array makes it run once on mount)
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('http://localhost:5157/products'); //get data from the Api
        setProducts(response.data);
      } catch (error) {
        console.error('Error fetching products:', error);
      }
    };

    fetchProducts();
  }, []);
//   handleEdit and handleSave for handling editing and saving product data.
//  handleEdit toggles the isEditing property of a product, allowing the user to switch between view and edit modes. 
//  handleSave sends a PUT request to update the product on the server and toggles back to view mode.
  const handleEdit = (productId) => {
    setProducts((prevProducts) =>
      prevProducts.map((product) =>
        product.id === productId ? { ...product, isEditing: !product.isEditing } : product
      )
    );
  };

  const handleSave = async (productId) => {
    const updatedProduct = products.find((product) => product.id === productId);
    // You may want to perform validation before sending the updated data to the server
    await axios.put(`http://localhost:5157/products/${productId}`, updatedProduct);
    handleEdit(productId); // Toggle back to view mode after saving
  };

  const handleDelete = async (productId) => {
    // Implement delete functionality based on productId
    await axios.delete(`http://localhost:5157/products/${productId}`);

    // Update the state to reflect the deletion
    setProducts((prevProducts) => prevProducts.filter((product) => product.id !== productId));
  };
//   handleInputChange to handle changes in input fields during editing. 
//   It updates the corresponding field of the product being edited.
  const handleInputChange = (productId, fieldName, value) => {
    setProducts((prevProducts) =>
      prevProducts.map((product) =>
        product.id === productId ? { ...product, [fieldName]: value } : product
      )
    );
  };
// Get the selected file from the input
  const handleImageChange = (productId, e) => {
    const file = e.target.files[0];
    // Create a new FileReader instance
    const reader = new FileReader();

    // Set up an event handler for when the file reading is complete
    reader.onloadend = () => {
         // Update the state (products) with the new image URL
      setProducts((prevProducts) =>
        prevProducts.map((product) =>
          product.id === productId ? { ...product, imageurl: reader.result } : product
        )
      );
    };
   // Check if a file is selected
    if (file) {
    // Read the contents of the selected file as a data URL
      reader.readAsDataURL(file);
    }
  };

//   The return statement renders the component. It displays a table with product information. 
//   If a product is in edit mode, it shows input fields; otherwise, it displays the product details. 
//   The "Edit," "Save," and "Delete" buttons trigger the respective functions. 
//   The entire table is loaded based on the products state.
return (
    <div className='product-container'>
      {/* <h1></h1> */}
      <div className="shoe-list">
        <table className="product-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Description</th>
              <th>Image</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>
                  {product.isEditing ? (
                    <input
                      value={product.name}
                      onChange={(e) => handleInputChange(product.id, 'name', e.target.value)}
                    />
                  ) : (
                    product.name
                  )}
                </td>
                <td>
                  {product.isEditing ? (
                    <textarea
                      value={product.description}
                      onChange={(e) => handleInputChange(product.id, 'description', e.target.value)}
                    />
                  ) : (
                    product.description
                  )}
                </td>
                <td>
                  {product.isEditing ? (
                    <>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageChange(product.id, e)}
                      />
                      <img src={product.imageurl} alt={product.name} />
                    </>
                  ) : (
                    <img src={product.imageurl} alt={product.name} />
                  )}
                </td>
                <td>
                  {product.isEditing ? (
                    <input
                      value={product.price}
                      onChange={(e) => handleInputChange(product.id, 'price', e.target.value)}
                    />
                  ) : (
                    `$${product.price}`
                  )}
                </td>
                <td>
                  {product.isEditing ? (
                    <button className="savebutton" onClick={() => handleSave(product.id)}>
                      Save
                    </button>
                  ) : (
                    <>
                      <button className="editbutton" onClick={() => handleEdit(product.id)}>
                        Edit
                      </button>
                      <button className="deletebutton" onClick={() => handleDelete(product.id)}>
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};



export default ProductPage;

// explanation

// {products.map((product) => (: This is a JavaScript expression within JSX, and it's using the map function to iterate over each product in the products array.
// <tr key={product.id}>: For each product, a table row (<tr>) is created with a unique key based on the product's id. The key prop is important for React to efficiently update and render the list.
// <td>: Inside the table row, a table cell (<td>) is created.
// {product.isEditing ? (: This is a conditional (ternary) operator. If product.isEditing is true, it renders the content inside the parentheses after the ?.
// <input> (Edit Mode): If product.isEditing is true, an input field is rendered. The value is set to product.name, and the onChange event handler calls handleInputChange when the input value changes. It passes the product.id, field name 'name', and the new value.
// ) : (: This part of the ternary operator separates the true and false conditions. If product.isEditing is false, it renders the content inside the parentheses after the :.
// product.name (View Mode): If product.isEditing is false, it displays the product name as plain text.
// </td>: Closes the table cell.
// {/* ... Other table cells for product details ... */}: Placeholder for other table cells containing product details (, description, image, price).
// ))}: Closes the map function and the curly braces for the JSX expression.