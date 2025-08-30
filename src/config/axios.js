import axios from "axios";

export const api = axios.create({
  baseURL: process.env.REACT_APP_BACKEND_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const apiWithToken = axios.create({
  baseURL: process.env.REACT_APP_BACKEND_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const getToken = () => {
  return localStorage.getItem("access_token");
};

apiWithToken.interceptors.request.use(
  (config) => {
    if (getToken()) {
      config.headers["Authorization"] = `Bearer ${getToken()}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;