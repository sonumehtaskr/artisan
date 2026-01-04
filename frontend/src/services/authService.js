
// src/services/authService.js
import api from './api';

const API_URL = '/auth';

// Register user
export const register = async (userData) => {
  const response = await api.post(`${API_URL}/register`, userData);
  if (response.data.data) {
    localStorage.setItem('user', JSON.stringify(response.data.data));
  }
  return response.data.data;
};

// Login user
export const login = async (userData) => {
  const response = await api.post(`${API_URL}/login`, userData);
  if (response.data.data) {
    localStorage.setItem('user', JSON.stringify(response.data.data));
  }
  return response.data.data;
};

// Logout user
export const logout = () => {
  localStorage.removeItem('user');
};

// Get current user
export const getMe = async () => {
  const response = await api.get(`${API_URL}/me`);
  return response.data.data;
};
