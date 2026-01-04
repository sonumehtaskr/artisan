
// src/services/productService.js
import api from './api';

const API_URL = '/products';

// Get all products with filters
export const getProducts = async (params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  const response = await api.get(`${API_URL}?${queryString}`);
  return response.data;
};

// Get single product
export const getProduct = async (id) => {
  const response = await api.get(`${API_URL}/${id}`);
  return response.data;
};

// Get featured products
export const getFeaturedProducts = async () => {
  const response = await api.get(`${API_URL}/featured`);
  return response.data;
};

// Create product (artisan only)
export const createProduct = async (productData) => {
  const response = await api.post(API_URL, productData);
  return response.data;
};

// Update product (artisan only)
export const updateProduct = async (id, productData) => {
  const response = await api.put(`${API_URL}/${id}`, productData);
  return response.data;
};

// Delete product (artisan only)
export const deleteProduct = async (id) => {
  const response = await api.delete(`${API_URL}/${id}`);
  return response.data;
};
