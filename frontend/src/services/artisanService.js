
// src/services/artisanService.js
import api from './api';

const API_URL = '/artisans';

// Get all artisans
export const getArtisans = async (params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  const response = await api.get(`${API_URL}?${queryString}`);
  return response.data;
};

// Get single artisan
export const getArtisan = async (id) => {
  const response = await api.get(`${API_URL}/${id}`);
  return response.data;
};

// Get artisan products
export const getArtisanProducts = async (id) => {
  const response = await api.get(`${API_URL}/${id}/products`);
  return response.data;
};

// Update artisan profile (artisan only)
export const updateArtisanProfile = async (data) => {
  const response = await api.put(`${API_URL}/profile`, data);
  return response.data;
};
