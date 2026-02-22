import React, { useEffect, useState } from "react";
import Navbar from "./Components/Navbar/Navbar";
import Footer from "./Pages/Footer";
import Buttons from "./Pages/Buttons";
import Videoplayer from "./Pages/Videoplayer.jsx";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Men from "./Pages/Men";
import AddProduct from "./Pages/Addproduct"; // Adjust the path as needed
import ProductPage from "./Pages/Productpage";
import AllProduct from "./Pages/Allproduct";
import ProductDetail from "./Pages/Productdetail";
import user from "./Components/Assets/user.png";
// import Login from "./formControl/login";
// import Signup from "./formControl/signup";
import Login from "./loginpage";
import { useLocation, Link } from "react-router-dom";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import "./App.css";
import Cartpage from "./Pages/Cart";
import Addadmin from "../src/Pages/Addadmin";
import Women from "./Pages/Women";
import Accessories from "./Pages/Accessories";
import Editprofile from "./Pages/Editprofile";
import Homeproducts from "./Pages/Homeproduct";
import Checkoutpage from "./Pages/Checkoutpage";
import Dashboard from "./Pages/Dashboard";
import EmailVerification from "./Pages/Email.jsx";
import Chatbot from "./Pages/Chatbot";
import ChatbotPopup from "./Pages/ChatbotPopup";
function App() {
  // Placeholder function
  const handleAddProduct = (newProduct) => {
    console.log("Adding product:", newProduct);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Men/:username?" element={<Men />} />
        <Route path="/Women/:username?" element={<Women />} />
        <Route path="/Accessories/:username?" element={<Accessories />} />
        <Route
          path="/AddProduct"
          element={<AddProduct onAddProduct={handleAddProduct} />}
        />
        {/* <Route path="/ProductPage" element={<ProductPage />} /> */}
        <Route path="/ProductPage/:username?" element={<ProductPage />} />
        <Route path="/AllProduct" element={<AllProduct />} />

        <Route
          path="/product-detail/:username/:id"
          element={<ProductDetail />}
        />
        <Route path="/login" element={<Login />} />
        <Route path="/Cartpage/:username?" element={<Cartpage />} />
        <Route path="/Editprofile/:username?" element={<Editprofile />} />

        <Route path="/Addadmin/:username?" element={<Addadmin />} />
        <Route path="/Checkoutpage" element={<Checkoutpage />} />
        <Route path="/Dashboard" element={<Dashboard />} />
        <Route path="/Email" element={<EmailVerification />} />
        {/* <Route path="/Chatbot" element={<Chatbot />} /> */}
        <Route path="/Chatbot" element={<ChatbotPopup />} />
        {/* <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} /> */}
      </Routes>
    </Router>
  );
}

function Home() {
  const location = useLocation();
  const navigate = useNavigate();

  const params = new URLSearchParams(location.search);
  const username = params.get("username");

  console.log("Username from URL:", username);

  return (
    <React.Fragment>
      <Navbar username={username} />
      <ChatbotPopup />
      <div className="login">
        {username ? (
          <div>
            <p
              className="username1"
              style={{
                fontSize: "15px",
                color:
                  window.location.pathname === "/"
                    ? "white"
                    : "yourDefaultColor",
              }}
            >
              {/* Hello,{username}! */}
            </p>
            <button className="logbutton1" onClick={() => navigate("/login")}>
              Logout
            </button>
          </div>
        ) : (
          <div>
            <p
              className="username2"
              style={{
                color:
                  window.location.pathname === "/"
                    ? "white"
                    : "yourDefaultColor",
              }}
            ></p>
            <button
              className="logbutton2"
              onClick={() => navigate("/login")}
            ></button>
          </div>
        )}
      </div>
      <Videoplayer />

      <Buttons username={username} />
      <div className="home-container">
        <Homeproducts username={username} />
      </div>
      <Footer />
    </React.Fragment>
  );
}

export default App;
