// Material UI imports
import Chip from "@mui/material/Chip";

import FaceIcon from "@mui/icons-material/Face";
import Paper from "@mui/material/Paper";
import LockIcon from "@mui/icons-material/Lock";

import Switch from "@mui/material/Switch";
import { useState } from "react";
import Login from "./formControl/login";
import Signup from "./formControl/signup";
import "./loginpage.css";

function App() {
  const [checked, setChecked] = useState(true);

  const handleChange = (event) => {
    setChecked(event.target.checked);
  };

  return (
    <div className="image">
      <div className="App">
        <Paper
          className="paper"
          elevation={3}
          style={{
            padding: "10px",
            paddingBottom: "50px",
            backgroundColor: "white",
            boxShadow: "0 0 20px rgba(0, 0, 0, 0.1)",
            backdropFilter: "blur(25px)",
            WebkitBackdropFilter: "blur(15px)",
          }}
        >
          <div className="center" align="center ">
            {checked ? (
              <Chip
                icon={<LockIcon />}
                label="Log In"
                variant="outlined"
                style={{ color: "black", borderColor: "black" }}
              />
            ) : (
              <Chip
                icon={<FaceIcon />}
                label="Sign Up"
                variant="outlined"
                style={{ color: "black", borderColor: "black" }}
              />
            )}
            <br />

            <Switch
              checked={checked}
              onChange={handleChange}
              inputProps={{ "aria-label": "controlled" }}
              style={{ color: "black" }}
            />
          </div>

          {checked ? <Login /> : <Signup />}
        </Paper>
      </div>
    </div>
  );
}

export default App;
