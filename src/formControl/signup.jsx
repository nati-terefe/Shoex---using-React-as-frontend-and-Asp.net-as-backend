
import React, { useState } from "react";


// Material UI Imports
import {
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  IconButton,
  Button,
  Input,
  Checkbox,
  Alert,
  Stack,
} from "@mui/material";
// Material UI Icon Imports
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import LoginIcon from "@mui/icons-material/Login";
import MailOutlineIcon from "@mui/icons-material/MailOutline";
import PersonIcon from "@mui/icons-material/Person";
import { useNavigate } from "react-router-dom";






// Email Validation
// const isEmail = (email) =>
//   /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(email);
  const Signup = () => {
    const [showPassword, setShowPassword] = useState(false);
  
    // Inputs
    const [usernameInput, setUsernameInput] = useState("");
    const [emailInput, setEmailInput] = useState("");
    const [passwordInput, setPasswordInput] = useState("");
    const [confirmPasswordInput, setConfirmPasswordInput] = useState("");
  
    // Inputs Errors
    const [usernameError, setUsernameError] = useState(false);
    const [emailError, setEmailError] = useState(false);
    const [passwordError, setPasswordError] = useState(false);
    const [confirmPasswordError, setConfirmPasswordError] = useState(false);
  
    // Overall Form Validity
    const [formValid, setFormValid] = useState(null);
    const [success, setSuccess] = useState(null);
  
    const navigate = useNavigate();
  
    const handleClickShowPassword = () => setShowPassword((show) => !show);
    const handleMouseDownPassword = (event) => {
      event.preventDefault();
    };
  
    const handleUsername = () => {
      setUsernameError(!usernameInput);
    };
  
    const handleEmail = () => {
      setEmailError(!emailInput || !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,4}$/i.test(emailInput));
    };
  
    const handlePassword = () => {
      setPasswordError(!passwordInput || passwordInput.length < 5 || passwordInput.length > 20);
    };
  
    const handleConfirmPassword = () => {
      setConfirmPasswordError(confirmPasswordInput !== passwordInput);
    };
  
    const handleSubmit = async () => {
      setSuccess(null);
  
      if (confirmPasswordError || !confirmPasswordInput) {
        setFormValid("Confirm Password does not match. Please Re-Enter");
        return;
      }
  
      if (usernameError || !usernameInput) {
        setFormValid("Username is required. Please Re-Enter");
        return;
      }
  
      if (emailError || !emailInput) {
        setFormValid("Email is invalid. Please Re-Enter");
        return;
      }
  
      if (passwordError || !passwordInput) {
        setFormValid("Password is required. Please Re-Enter");
        return;
      }
  
      
      try {
        // Check if the username already exists
        const usernameExistsResponse = await fetch(`http://localhost:5157/login/${usernameInput}`);
        
        if (usernameExistsResponse.status === 404) {
          // If the status is 404, it means the username doesn't exist
          setFormValid(null);
    
          // Proceed to create the user account
          try {
            const response = await fetch('http://localhost:5157/login/create', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                username: usernameInput,
                password: passwordInput,
                role: 'client',
              }),
            });
    
            if (response.ok) {
              setSuccess("User created successfully");
              // navigate('/');
            } else {
              console.log('Server Error:', response.statusText);
              setFormValid("Error creating user");
            }
          } catch (error) {
            console.error('Error during signup:', error.message);
            setFormValid("Error during signup");
          }
        } else {
          // If the status is not 404, it means the username already exists
          setFormValid("Username already taken. Please choose a different one.");
        }
      } catch (error) {
        console.error('Error checking username:', error.message);
        setFormValid("Error checking username");
      }
    };
  
  return (
    <div className="background_image">


    
    <div>
      <div style={{ marginTop: "10px" }}>
      <h2 style={{ textAlign: 'center' }}>
  Create new account
  
</h2>
<TextField
  error={usernameError}
  label="Username"
  id="standard-basic"
  variant="standard"
  sx={{ width: "100%" }}
  size="small"
  value={usernameInput}
  onChange={(event) => {
    setUsernameInput(event.target.value);
  }}
  onBlur={handleUsername}
/>


      </div>

     {/* Mail Icon */}
     <div style={{ marginTop: "5px" }}>
  <FormControl sx={{ width: "100%" }} variant="standard">
    <InputLabel
      error={emailError}
      htmlFor="standard-adornment-email"
    >
      Email Address
    </InputLabel>
    <Input
      error={emailError}
      onBlur={handleEmail}
      id="standard-adornment-email"
      type="email"
      onChange={(event) => {
        setEmailInput(event.target.value);
      }}
      value={emailInput}
      endAdornment={
        <InputAdornment position="end">
          <IconButton aria-label="email icon" style={{ height: "40px" }}>
            {/* Add your mail icon here */}
            <MailOutlineIcon />
          </IconButton>
        </InputAdornment>
      }
    />
  </FormControl>
</div>

<div style={{ marginTop: "5px", }}>
  <FormControl sx={{ width: "100%" }} variant="standard">
    <InputLabel
      error={passwordError}
      htmlFor="standard-adornment-password"
    >
      Password
    </InputLabel>
    <Input
      error={passwordError}
      onBlur={handlePassword}
      id="standard-adornment-password"
      type={showPassword ? "text" : "password"}
      onChange={(event) => {
        setPasswordInput(event.target.value);
      }}
      value={passwordInput}
      endAdornment={
        <InputAdornment position="end">
          <IconButton
            aria-label="toggle password visibility"
            onClick={handleClickShowPassword}
            onMouseDown={handleMouseDownPassword}
            style={{ height: "48px" }} // Set the height to match your design
          >
            {showPassword ? <VisibilityOff /> : <Visibility />}
          </IconButton>
        </InputAdornment>
      }
    />
  </FormControl>
</div>


      <div style={{ marginTop: "5px" }}>
  <FormControl sx={{ width: "100%" }} variant="standard">
    <InputLabel
      error={confirmPasswordError}
      htmlFor="standard-adornment-confirm-password"
    >
      Confirm Password
    </InputLabel>
    <Input
      error={confirmPasswordError}
      onBlur={handleConfirmPassword}
      id="standard-adornment-confirm-password"
      type={showPassword ? "text" : "password"}
      onChange={(event) => {
        setConfirmPasswordInput(event.target.value);
      }}
      value={confirmPasswordInput}
      endAdornment={
        <InputAdornment position="end">
          <IconButton
            aria-label="toggle password visibility"
            onClick={handleClickShowPassword}
            onMouseDown={handleMouseDownPassword}
          >
            {showPassword ? <VisibilityOff /> : <Visibility />}
          </IconButton>
        </InputAdornment>
      }
    />
  </FormControl>
</div>


      <div style={{ marginTop: "10px" }}>
        <Button
          variant="contained"
          fullWidth
          startIcon={<LoginIcon />}
          onClick={handleSubmit}
        >
          LOGIN
        </Button>
      </div>

      {/* Show Form Error if any */}
      {formValid && (
        <Stack sx={{ width: "100%", paddingTop: "10px" }} spacing={2}>
          <Alert severity="error" size="small">
            {formValid}
          </Alert>
        </Stack>
      )}

      {/* Show Success if no issues */}
      {success && (
        <Stack sx={{ width: "100%", paddingTop: "10px" }} spacing={2}>
          <Alert severity="success" size="small">
            {success}
          </Alert>
        </Stack>
      )}

      <div style={{ marginTop: "7px", fontSize: "10px" ,fontFamily: "Arial"}} margin="left">
        <a> Do you have an account ?</a>
        <br />
        {/* Do you have an account ?{" "}
        <small style={{ textDecoration: "underline", color: "blue" }}>
          Sign Up
        </small> */}
      </div>
    </div>
    </div>
  );
};
export default Signup;