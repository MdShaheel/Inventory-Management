import axios from "axios";

const API_URL = "http://localhost:8080";

export const signupUser = (userData) => {
  return axios.post(`${API_URL}/signup`, userData);
};