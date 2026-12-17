import axios from "axios";

const axiosInstances = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL_AUTH,
  timeout: 10000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

const userAuthenticateInstaces = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL_AUTHENTICATE_USER,
  timeout: 10000,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
})

export { axiosInstances, userAuthenticateInstaces };
