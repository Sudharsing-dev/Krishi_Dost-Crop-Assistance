import { Navigate } from "react-router-dom";
import AuthService from "../services/AuthService";

const ProtectedRoute = ({ children, role }) => {
  const token = AuthService.getToken();
  const userRole = AuthService.getRole();

  if (!token) return <Navigate to="/login" />;
  if (role && role !== userRole) return <Navigate to="/login" />;

  return children;
};

export default ProtectedRoute;
