import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthService from "../services/AuthService";
import { TextField, Button, Box, Link, Alert } from "@mui/material";

function LoginForm({ onRegisterClick }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await AuthService.login({ email, password });

      // role-based redirect
      if (res.role === "ADMIN") {
        navigate("/admin/dashboard");
      } else if (res.role === "STUDENT") {
        navigate("/student/dashboard");
      } else {
        setError("Unknown role received from server.");
      }

    } catch (err) {
      console.error("Login Error:", err);
      setError(err.response?.data?.message || err.response?.data || "Login failed. Please check your credentials.");
    }
  };

  return (
    <Box component="form" onSubmit={handleLogin} sx={{ mt: 1, width: '100%' }}>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <TextField
        margin="normal"
        required
        fullWidth
        id="email"
        label="Email Address"
        name="email"
        autoComplete="email"
        autoFocus
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <TextField
        margin="normal"
        required
        fullWidth
        name="password"
        label="Password"
        type="password"
        id="password"
        autoComplete="current-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <Button
        type="submit"
        fullWidth
        variant="contained"
        sx={{ mt: 3, mb: 2 }}
      >
        Sign In
      </Button>

      <Box sx={{ textAlign: 'center' }}>
        <Link component="button" variant="body2" onClick={onRegisterClick}>
          {"Don't have an account? Sign Up"}
        </Link>
      </Box>
    </Box>
  );
}

export default LoginForm;
