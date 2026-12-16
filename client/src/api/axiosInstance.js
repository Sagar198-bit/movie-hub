import axios from "axios";

const axiosInstances = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL_REGISTER,
  timeout: 10000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

export default axiosInstances;
