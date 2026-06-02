import { useState } from "react";
import AuthService from "../services/AuthService";
import { TextField, Button, Box, MenuItem, Alert, FormControl, InputLabel, Select } from "@mui/material";

function Register({ onSuccess }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "STUDENT",
    quotaName: "GENERAL"
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const payload = { ...formData };
      if (payload.role !== "STUDENT") {
        delete payload.quotaName;
      }
      await AuthService.register(payload);
      alert("Registered successfully! Please login.");

      onSuccess();

    } catch (err) {
      console.error("Register Error:", err);
      setError(err.response?.data?.message || err.response?.data || "Registration failed. Please try again.");
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1, width: '100%' }}>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

      <TextField
        margin="normal"
        required
        fullWidth
        id="name"
        label="Full Name"
        name="name"
        autoFocus
        value={formData.name}
        onChange={handleChange}
      />

      <TextField
        margin="normal"
        required
        fullWidth
        id="email"
        label="Email Address"
        name="email"
        autoComplete="email"
        value={formData.email}
        onChange={handleChange}
      />

      <TextField
        margin="normal"
        required
        fullWidth
        name="password"
        label="Password"
        type="password"
        id="password"
        autoComplete="new-password"
        value={formData.password}
        onChange={handleChange}
      />

      <FormControl fullWidth margin="normal">
        <InputLabel id="role-label">Role</InputLabel>
        <Select
          labelId="role-label"
          id="role"
          name="role"
          value={formData.role}
          label="Role"
          onChange={handleChange}
        >
          <MenuItem value="STUDENT">Student</MenuItem>
          <MenuItem value="ADMIN">Admin</MenuItem>
        </Select>
      </FormControl>

      {formData.role === "STUDENT" && (
        <FormControl fullWidth margin="normal" required>
          <InputLabel id="category-label">Category</InputLabel>
          <Select
            labelId="category-label"
            id="quotaName"
            name="quotaName"
            value={formData.quotaName}
            label="Category"
            onChange={handleChange}
          >
            <MenuItem value="GENERAL">GENERAL</MenuItem>
            <MenuItem value="SC">SC</MenuItem>
            <MenuItem value="ST">ST</MenuItem>
            <MenuItem value="OBC">OBC</MenuItem>
            <MenuItem value="MANAGEMENT">MANAGEMENT</MenuItem>
            <MenuItem value="SPORTS">SPORTS</MenuItem>
          </Select>
        </FormControl>
      )}

      <Button
        type="submit"
        fullWidth
        variant="contained"
        sx={{ mt: 3, mb: 2 }}
      >
        Register
      </Button>

      <Button
        fullWidth
        variant="text"
        onClick={onSuccess}
      >
        Back to Login
      </Button>
    </Box>
  );
}

export default Register;
