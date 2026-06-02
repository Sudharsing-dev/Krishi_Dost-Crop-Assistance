import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { createTheme, ThemeProvider, CssBaseline } from "@mui/material";
import Login from "./pages/Login";
import StudentDashboard from "./pages/StudentDashboard";
import StudentProfile from "./pages/StudentProfile";
import StudentFees from "./pages/StudentFees";
import AdminDashboard from "./pages/AdminDashboard";
import AdminPayments from "./pages/AdminPayments";
import GenerateFee from "./pages/GenerateFee";
import PayFee from "./pages/PayFee";
import StudentDetails from "./pages/StudentDetails";
import ProtectedRoute from "./routes/ProtectedRoute";
import Layout from "./components/Layout";

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f4f6f8',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />

          <Route element={<Layout />}>
            <Route path="/login" element={<Login />} />

            <Route
              path="/student/dashboard"
              element={
                <ProtectedRoute role="STUDENT">
                  <StudentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/profile"
              element={
                <ProtectedRoute role="STUDENT">
                  <StudentProfile />
                </ProtectedRoute>
              }
            />
            <Route
              path="/student/fees"
              element={
                <ProtectedRoute role="STUDENT">
                  <StudentFees />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin/dashboard"
              element={
                <ProtectedRoute role="ADMIN">
                  <AdminDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/generate-fee/:studentId"
              element={
                <ProtectedRoute role="ADMIN">
                  <GenerateFee />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/pay-fee/:studentId"
              element={
                <ProtectedRoute role="ADMIN">
                  <PayFee />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/payments"
              element={
                <ProtectedRoute role="ADMIN">
                  <AdminPayments />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/student-details/:studentId"
              element={
                <ProtectedRoute role="ADMIN">
                  <StudentDetails />
                </ProtectedRoute>
              }
            />
          </Route>

        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
