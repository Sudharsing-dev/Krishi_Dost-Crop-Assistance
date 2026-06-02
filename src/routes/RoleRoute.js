import AuthService from "../services/AuthService";
import { Navigate } from "react-router-dom";

function RoleRoute({ role, children }) {
  const userRole = AuthService.getRole();

  if (userRole !== role) {
    return <Navigate to="/login" />;
  }

  return children;
}

export default RoleRoute;
