import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:4000", 
});

export const registerUser = (data: { name: string; email: string; password: string }) =>
  API.post("/auth/register", data);

export const loginUser = (data: { email: string; password: string }) => API.post("/auth/login", data);

export default API;
