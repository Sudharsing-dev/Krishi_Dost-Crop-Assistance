import api from "../api/axiosConfig";

const login = async (data) => {
  const res = await api.post("/auth/login", data);
  console.log("Login API Response:", res.data); // DEBUG

  // 1. Extract Token
  const token = res.data.accessToken || res.data.token || res.data.jwt;
  if (token) {
    localStorage.setItem("token", token);
  } else {
    console.error("NO TOKEN FOUND IN LOGIN RESPONSE");
  }

  // 2. Extract User Details (Handle flat or nested structure)
  const userObj = res.data.user || res.data;
  const role = userObj.role || res.data.role;
  const userId = userObj.userId || userObj.id || res.data.userId;

  if (role) localStorage.setItem("role", role);
  if (userId) localStorage.setItem("userId", userId);

  return res.data;
};

const register = async (data) => {
  const res = await api.post("/auth/register", data);
  return res.data;
};

const getToken = () => localStorage.getItem("token");
const getRole = () => localStorage.getItem("role");
const getUserId = () => localStorage.getItem("userId");
const logout = () => localStorage.clear();

export default {
  login,
  register,
  getToken,
  getRole,
  getUserId,
  logout
};
