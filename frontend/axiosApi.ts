import axios from "axios";

const axiosApi = axios.create({
  baseURL: "http://localhost:3000",
});

axiosApi.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = token;
  }
  return config;
});

export default axiosApi;
