import { useState } from "react";
import { Container, Paper, Box, Typography } from "@mui/material";
import LoginForm from "../components/LoginForm";
import Register from "./Register";
import SchoolIcon from '@mui/icons-material/School';

function Login() {
  const [showRegister, setShowRegister] = useState(false);

  return (
    <Container maxWidth="xs">
      <Box
        sx={{
          marginTop: 8,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Paper elevation={3} sx={{ p: 4, width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Box sx={{ m: 1, bgcolor: 'primary.main', borderRadius: '50%', p: 1, display: 'flex' }}>
            <SchoolIcon sx={{ color: 'white' }} />
          </Box>
          <Typography component="h1" variant="h5" sx={{ mb: 3 }}>
            {showRegister ? "Student Registration" : "Welcome Back"}
          </Typography>

          {showRegister ? (
            <Register onSuccess={() => setShowRegister(false)} />
          ) : (
            <LoginForm onRegisterClick={() => setShowRegister(true)} />
          )}
        </Paper>
      </Box>
    </Container>
  );
}

export default Login;
