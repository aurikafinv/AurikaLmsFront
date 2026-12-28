import axios from "axios";
import { clearSession } from "./session";

// The one API client: adds the login token, keeps the renewed one, and ends the session on a 401.
const axiosInstance = axios.create({ headers: { "Content-Type": "application/json" } });

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => {
    const newToken = response.headers["x-new-token"];
    // Not after a logout: an answer still on its way would log the person in again.
    if (newToken && localStorage.getItem("authToken")) localStorage.setItem("authToken", newToken);
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      clearSession();
      window.location.hash = "#/Login";
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
