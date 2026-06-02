import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "", 
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  console.log(`[Request] ${config.method.toUpperCase()} ${config.url}`);
  if (token) {
    console.log("Attaching Authorization Header");
    config.headers.Authorization = "Bearer " + token;
  } else {
    console.warn("No token found in localStorage for this request.");
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("[API Error]", error);
    if (error.response) {
      console.error("Status:", error.response.status);
      console.error("Data:", error.response.data);
    }
    if (error.response && error.response.status === 403) {
      console.warn("403 Forbidden - Access Denied");
      
    }
    return Promise.reject(error);
  }
);

export default api;
