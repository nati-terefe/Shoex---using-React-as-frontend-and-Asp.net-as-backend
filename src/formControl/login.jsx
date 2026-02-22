// import './App.css';
import React, { useState } from "react";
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
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import LoginIcon from "@mui/icons-material/Login";
import { useNavigate } from 'react-router-dom';


export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [usernameError, setUsernameError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);
  const [formValid, setFormValid] = useState(null);
  const [success, setSuccess] = useState(null);

  const navigate = useNavigate();
  const [username, setUsername] = useState("");

  const handleClickShowPassword = () => setShowPassword((show) => !show);
  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  const handleUsername = () => {
    if (!usernameInput || usernameInput.length < 5 || usernameInput.length > 15) {
      setUsernameError(true);
      setFormValid("Username must be between 5 - 15 characters long. Please Re-Enter");
    } else {
      setUsernameError(false);
      setFormValid(null);
    }
  };

  const handlePassword = () => {
    if (!passwordInput || passwordInput.length < 5 || passwordInput.length > 20) {
      setPasswordError(true);
    } else {
      setPasswordError(false);
    }
  };

  const handleSubmit = async () => {
    setSuccess(null);
  
    try {
      const response = await fetch('http://localhost:5157/login/account', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username: usernameInput, password: passwordInput }),
      });
  
      console.log('Server Response:', response);
  
      if (response.ok) {
        const user = await response.json();
        console.log('User Data:', user);
  
        if (user && user.role) {
          setSuccess("Login successful");
  
          if (user.role.toLowerCase() === 'admin') {
            navigate(`/Dashboard?username=${usernameInput}`);
          } else {
            navigate(`/?username=${usernameInput}`);
            // ?password=${passwordInput}
          }
        } else {
          setFormValid("Invalid response from the server");
        }
      } else {
        console.log('Server Error:', response.statusText);
        setFormValid("Invalid username or password");
      }
    } catch (error) {
      console.error('Error during login:', error.message);
      setFormValid("Error during login");
    }
  };
  
  return (
    <div className="background_image">
      <div className="check">
        <h2 style={{ textAlign: 'center' }}>
          Welcome back to Shoe 
          <span style={{ color: 'lightblue' }}> X</span>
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

        {/* Display error message for username */}
        {usernameError && (
          <Stack sx={{ width: "100%", paddingTop: "5px" }} spacing={2}>
            <Alert severity="error" size="small">
              Username is required.
            </Alert>
          </Stack>
        )}

        <div style={{ marginTop: "5px" }}>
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
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
            />
          </FormControl>
        </div>

        <div style={{ marginTop: "5px", display: "flex", alignItems: "center" }}>
          {/* <Checkbox
            {...label}
            size="small"
            onChange={(event) => setRememberMe(event.target.checked)}
          /> */}
          <span style={{ fontSize: "10px", marginLeft: "5px", fontFamily: "Arial" }}>Remember Me</span>
        </div>

        <div style={{ marginTop: "0px" }}>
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

        <div style={{ marginTop: "7px", fontSize: "10px", fontFamily: "Arial" }} margin="left">
          <a>Forgot Password ?</a>
        </div>
      </div>
    </div>
  );
}
