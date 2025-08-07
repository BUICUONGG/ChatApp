import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "http://locallhost:5001/api",
  withCredentials: true,
});
