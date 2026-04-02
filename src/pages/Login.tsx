import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  IconButton,
  InputAdornment
} from "@mui/material";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";
import { Link } from "react-router-dom";
import axios from "axios";

import Footer from "../components/Footer";
import HomeHeader from "../components/HomeHeader";

const Login: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  try {

    const res = await axios.post(
      "http://localhost:5000/api/login",
      {
        email,
        password
      }
    );

    localStorage.setItem("token", res.data.token);

    window.location.href = "/dashboard";

  } catch (error) {

    alert("Invalid login");

  }
};

  return (
    <>
      {/* HEADER */}
      <HomeHeader />

      {/* LOGIN SECTION */}
      <Box
        sx={{
          minHeight: "100vh",
          backgroundImage: "url(/assets/home/bg.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          position: "relative",
          px: 2
        }}
      >
        {/* Dark overlay */}
        <Box
          sx={{
            position: "absolute",
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.55)"
          }}
        />

        {/* Login Card */}
        <Paper
          elevation={10}
          sx={{
            position: "relative",
            zIndex: 2,
            width: 420,
            maxWidth: "90%",
            p: 5,
            borderRadius: 4,
            backdropFilter: "blur(15px)",
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.2)",
            color: "#fff",
            textAlign: "center"
          }}
        >
          <Box sx={{ mb: 2 }}>
            <FlightTakeoffIcon sx={{ fontSize: 50 }} />
          </Box>

          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
            IRDSM AVIATION
          </Typography>

          <Typography sx={{ mb: 4, opacity: 0.8 }}>
            Student & Staff Portal
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Email"
              margin="normal"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon sx={{ color: "#fff" }} />
                  </InputAdornment>
                )
              }}
              sx={{
                input: { color: "#fff" },
                label: { color: "#ddd" }
              }}
            />

            <TextField
              fullWidth
              label="Password"
              type={showPassword ? "text" : "password"}
              margin="normal"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon sx={{ color: "#fff" }} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      sx={{ color: "#fff" }}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
              sx={{
                input: { color: "#fff" },
                label: { color: "#ddd" }
              }}
            />

            <Button
              fullWidth
              variant="contained"
              type="submit"
              sx={{
                mt: 3,
                py: 1.5,
                fontWeight: 600
              }}
            >
              Login
            </Button>
          </form>

          <Typography sx={{ mt: 3 }}>
            Forgot password?{" "}
            <Link to="/" style={{ color: "#90caf9" }}>
              Reset here
            </Link>
          </Typography>
        </Paper>
      </Box>

      {/* FOOTER */}
      <Footer />
    </>
  );
};

export default Login;