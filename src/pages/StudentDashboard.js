
import React from "react";
import { useNavigate } from "react-router-dom";
import { Box, Typography, Card, CardActionArea, CardContent, Grid } from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import PaymentIcon from "@mui/icons-material/Payment";
import LogoutIcon from "@mui/icons-material/Logout";
import AuthService from "../services/AuthService";

const StudentDashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    AuthService.logout();
    navigate("/login");
  };

  return (
    <Box sx={{ p: 4, textAlign: 'center' }}>
      <Typography variant="h3" gutterBottom sx={{ mb: 5 }}>Student Dashboard</Typography>

      <Grid container spacing={4} justifyContent="center">
        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardActionArea onClick={() => navigate("/student/profile")} sx={{ height: '100%', p: 4 }}>
              <PersonIcon sx={{ fontSize: 60, color: 'primary.main' }} />
              <CardContent>
                <Typography variant="h5">My Profile</Typography>
                <Typography color="text.secondary">View and Edit your personal details</Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardActionArea onClick={() => navigate("/student/fees")} sx={{ height: '100%', p: 4 }}>
              <PaymentIcon sx={{ fontSize: 60, color: 'success.main' }} />
              <CardContent>
                <Typography variant="h5">Fee & Payments</Typography>
                <Typography color="text.secondary">Check pending fees and make payments</Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ height: '100%' }}>
            <CardActionArea onClick={handleLogout} sx={{ height: '100%', p: 4 }}>
              <LogoutIcon sx={{ fontSize: 60, color: 'error.main' }} />
              <CardContent>
                <Typography variant="h5">Logout</Typography>
                <Typography color="text.secondary">Sign out of your account</Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default StudentDashboard;
