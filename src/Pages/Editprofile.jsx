import React, { useState, useEffect } from "react";
import "./Editprofile.css";
import {
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  IconButton,
  Button,
  Input,
  Alert,
  Stack,
} from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import DeleteIcon from "@mui/icons-material/Delete";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const EditProfile = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isEditable, setIsEditable] = useState(false);

  // Inputs
  const [usernameInput, setUsernameInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");

  // Inputs Errors
  const [passwordError, setPasswordError] = useState(false);

  // Overall Form Validity
  const [formValid, setFormValid] = useState(null);
  const [success, setSuccess] = useState(null);

  const { username } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch user data using the username from the URL
    const fetchUserData = async () => {
      try {
        const response = await axios.get(`http://localhost:5157/login/${username}`);
        const userData = response.data;

        setUsernameInput(userData.userName);
        setPasswordInput(userData.passwordHash);
      
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    };

    if (isEditable || !isEditable) {
      // Fetch user data only when in edit mode
      fetchUserData();
    }
  }, [isEditable, username]);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handlePassword = () => {
    setPasswordError(
      !passwordInput || passwordInput.length < 5 || passwordInput.length > 20
    );
  };

  const handleEdit = () => {
    setIsEditable(true);
  };

  const handleSave = async () => {
    try {
      // Make API request to update user data
      await axios.put(`http://localhost:5157/login/${username}`, {
        NewUsername: usernameInput,
        NewPassword: passwordInput,
      });

      setSuccess("User data updated successfully");
      navigate("/login");
    } catch (error) {
      console.error("Error updating user data:", error);
      setFormValid("Error updating user data");
    }
  };

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete your account?")) {
      try {
        // Make API request to delete user data
        await axios.delete(`http://localhost:5157/login/${username}`);
        setSuccess("User account deleted successfully");

        // Redirect to home or another page after deletion
        navigate("/login");
      } catch (error) {
        console.error("Error deleting user account:", error);
        setFormValid("Error deleting user account");
      }
    }
  };

  return (
    <div className="page-container">
      <div className="profile-container">
        <div style={{ marginTop: "10px" }}>
          <h2 className="edit-profile-title">Edit Profile</h2>
          <TextField
            label="Username"
            id="standard-basic"
            variant="standard"
            sx={{ width: "100%" }}
            size="small"
            value={usernameInput}
            onChange={(event) => {
              setUsernameInput(event.target.value);
            }}
            disabled={!isEditable}
          />
        </div>

        <div style={{ marginTop: "5px" }}>
          <FormControl sx={{ width: "100%" }} variant="standard">
            <InputLabel
              className="password-label"
              error={passwordError}
              htmlFor="standard-adornment-password"
            >
              Password
            </InputLabel>
            <Input
              className="password-input"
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
                    onMouseDown={(event) => event.preventDefault()}
                    style={{ height: "48px" }}
                  >
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              }
              disabled={!isEditable}
            />
          </FormControl>
        </div>

        <div style={{ marginTop: "10px" }}>
          {isEditable ? (
            <>
              <Button
                className="edit-buttons"
                variant="contained"
                fullWidth
                startIcon={<SaveIcon />}
                onClick={handleSave}
              >
                Save
              </Button>
              <Button
                className="edit-buttons"
                variant="contained"
                fullWidth
                startIcon={<DeleteIcon />}
                onClick={handleDelete}
              >
                Delete
              </Button>
            </>
          ) : (
            <Button
              className="edit-buttons"
              variant="contained"
              fullWidth
              startIcon={<EditIcon />}
              onClick={handleEdit}
            >
              Edit
            </Button>
          )}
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
      </div>
    </div>
  );
};

export default EditProfile;
