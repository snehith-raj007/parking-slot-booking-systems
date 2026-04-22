import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.DEV ? "/api" : import.meta.env.VITE_API_URL || "/api"
});

api.interceptors.request.use((config) => {
  const savedUser = localStorage.getItem("parkingUser");

  if (savedUser) {
    const user = JSON.parse(savedUser);
    if (user?.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
  }

  return config;
});

export default api;
