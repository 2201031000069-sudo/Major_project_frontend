import axios from "axios";

// Create one axios instance with the backend base URL
const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
  timeout: 30000,
});

export default api;