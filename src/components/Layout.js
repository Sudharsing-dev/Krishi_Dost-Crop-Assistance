import { AppBar, Toolbar, Typography, Button, Box, Container } from "@mui/material";
import { Outlet, useNavigate } from "react-router-dom";
import AuthService from "../services/AuthService";

const Layout = () => {
    const navigate = useNavigate();
    const role = AuthService.getRole();

    const handleLogout = () => {
        AuthService.logout();
        navigate("/login");
    };

    return (
        <Box sx={{ flexGrow: 1, minHeight: '100vh', bgcolor: '#f5f5f5' }}>
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                        College Fee Portal
                    </Typography>
                    {role === "ADMIN" && (
                        <>
                            <Button color="inherit" onClick={() => navigate("/admin/dashboard")}>Dashboard</Button>
                            <Button color="inherit" onClick={() => navigate("/admin/payments")}>All Payments</Button>
                        </>
                    )}
                    {role === "STUDENT" && (
                        <>
                            <Button color="inherit" onClick={() => navigate("/student/dashboard")}>Dashboard</Button>
                            <Button color="inherit" onClick={() => navigate("/student/profile")}>Profile</Button>
                            <Button color="inherit" onClick={() => navigate("/student/fees")}>Fees</Button>
                        </>
                    )}
                    {role && (
                        <Button color="inherit" onClick={handleLogout} sx={{ ml: 2 }}>
                            Logout
                        </Button>
                    )}
                </Toolbar>
            </AppBar>
            <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
                <Outlet />
            </Container>
        </Box>
    );
};

export default Layout;
