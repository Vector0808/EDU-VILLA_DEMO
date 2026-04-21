import axios from "axios";


const BASE_URL =
  window.location.hostname === "localhost"
    ? "http://192.168.43.7:5001"
    : "https://erp2-0-2.onrender.com";

const API = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});




export default API;









