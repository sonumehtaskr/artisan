
// src/services/categoryService.js
import api from './api';

const API_URL = '/categories';

// Get all categories
export const getCategories = async () => {
  const response = await api.get(API_URL);
  return response.data;
};

// Get single category
export const getCategory = async (id) => {
  const response = await api.get(`${API_URL}/${id}`);
  return response.data;
};
