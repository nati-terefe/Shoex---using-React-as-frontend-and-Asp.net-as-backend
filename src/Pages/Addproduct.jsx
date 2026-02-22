import React, { useState } from 'react';
import axios from 'axios';
import './Addproduct.css';



const AddProduct = ({ onAddProduct }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    category: '',
    price: '',
    image: null,
    color: '',       
    shoesType: '',
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      setFormData((prevData) => ({
        ...prevData,
        image: reader.result,
      }));
    };

    if (file) {
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    let isValid = true;
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
      isValid = false;
    }

    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
      isValid = false;
    }

    if (!formData.price.trim() || isNaN(parseFloat(formData.price))) {
      newErrors.price = 'Price is required and must be a number';
      isValid = false;
    }

    if (!formData.category.trim()) {
      newErrors.category = 'Category is required';
      isValid = false;
    }
    if (!formData.color) {
      newErrors.color = 'Color is required';
      isValid = false;
    }
    if (!formData.shoesType) {
      newErrors.shoesType = 'Shoes Type is required';
      isValid = false;
    }
  

    if (!formData.image) {
      newErrors.image = 'Image is required';
      isValid = false;
    } else if (!formData.image.startsWith('data:image/')) {
      newErrors.image = 'Invalid image file type';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e) => {
    // is a method commonly used in event handlers in JavaScript, 
    // especially in the context of handling form submissions in web applications.
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      const parsedPrice = parseFloat(formData.price);
      const response = await axios.post('http://localhost:5157/products', {
        Name: formData.name,
        Description: formData.description,
        Productcategory: formData.category,
        Price: parsedPrice,
        Imageurl: formData.image,
        Color: formData.color,         // Include color
        Shoestype: formData.shoesType, // Include shoesType
      });

      if (response && response.data) {
        console.log('Product added successfully:', response.data);
        onAddProduct(response.data);
        setFormData({
          name: '',
          description: '',
          category: '',
          price: '',
          image: null,
          Color:'',
          Shoestype:''

          
        });
        setSuccessMessage('Product added successfully!');
        setTimeout(() => setSuccessMessage(null), 3000);
      } else {
        console.error('Invalid response format:', response);
      }
    } catch (error) {
      console.error('Error adding product:', error);
    }
  };

  return (
    <div className='Addproduct-body'>
      {/* <h1>Add Product</h1> */}
      {successMessage && <div className="success-message">{successMessage}</div>}
      <form className="Addproduct-form" onSubmit={handleSubmit}>
      <legend className='formtext'>Add Product</legend>
        <label>
         {/* name */}
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            placeholder="Name"
          />
          {errors.name && <div className="error-message">{errors.name}</div>}
        </label>
        <br />

        <label>
          {/* Description: */}
          <textarea
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Description"
          />
          {errors.description && <div className="error-message">{errors.description}</div>}
        </label>
        <br />

        <label>
          {/* Price: */}
          <input
            type="text"
            name="price"
            value={formData.price}
            onChange={handleInputChange}
            placeholder="Price"
          />
          {errors.price && <div className="error-message">{errors.price}</div>}
        </label>
        <br />

        <label>
           Shoe Category: 
          <br />
          <input
            type="radio"
            name="category"
            value="male"
            checked={formData.category === 'male'}
            onChange={handleInputChange}
          />{' '}
          male
          <br />
          <input
            type="radio"
            name="category"
            value="female"
            checked={formData.category === 'female'}
            onChange={handleInputChange}
          />{' '}
          female
          <br />
          <input
            type="radio"
            name="category"
            value="accessories"
            checked={formData.category === 'accessories'}
            onChange={handleInputChange}
          />{' '}
          accessories
          {errors.category && <div className="error-message">{errors.category}</div>}
        </label>
        <br />
        {/* Shoes color: */}
        <label className='shoe-color'>
        Shoe Color: 
        <br />
        <input
          type="radio"
          name="color"
          value="red"
          checked={formData.color === 'red'}
          onChange={handleInputChange}
        />{' '}
        Red
        <br />
        <input
          type="radio"
          name="color"
          value="blue"
          checked={formData.color === 'blue'}
          onChange={handleInputChange}
        />{' '}
        Blue
        <br />
        <input
          type="radio"
          name="color"
          value="black"
          checked={formData.color === 'black'}
          onChange={handleInputChange}
        />{' '}
        Black
        <br />
        <input
          type="radio"
          name="color"
          value="green"
          checked={formData.color === 'green'}
          onChange={handleInputChange}
        />{' '}
        Green
        <br />
        <input
          type="radio"
          name="color"
          value="white"
          checked={formData.color === 'white'}
          onChange={handleInputChange}
        />{' '}
        White
        <br />
        <input
          type="radio"
          name="color"
          value="pink"
          checked={formData.color === 'pink'}
          onChange={handleInputChange}
        />{' '}
        Pink
        {errors.color && <div className="error-message">{errors.color}</div>}
      </label>
      <br />
{/* shoes type */}
<label className='shoetype'>
        Shoes Type:
        <br />
        <input
          type="radio"
          name="shoesType"
          value="running"
          checked={formData.shoesType === 'running'}
          onChange={handleInputChange}
        />{' '}
        Running
        <br />
        <input
          type="radio"
          name="shoesType"
          value="football"
          checked={formData.shoesType === 'football'}
          onChange={handleInputChange}
        />{' '}
        Football
        <br />
        <input
          type="radio"
          name="shoesType"
          value="basketball"
          checked={formData.shoesType === 'basketball'}
          onChange={handleInputChange}
        />{' '}
        Basketball
        <br />
        <input
          type="radio"
          name="shoesType"
          value="tennis"
          checked={formData.shoesType === 'tennis'}
          onChange={handleInputChange}
        />{' '}
        Tennis
        {errors.shoesType && <div className="error-message">{errors.shoesType}</div>}
      </label>
      <br />


          {/* ////////////// */}
        <label className='imageupload'>
          Upload Image:
          <input type="file" accept="image/*" onChange={handleImageChange} />
          {errors.image && <div className="error-message">{errors.image}</div>}
        </label>
        <br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default AddProduct;
