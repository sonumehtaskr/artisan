
// src/services/cartService.js
import api from './api';

const API_URL = '/cart';

// Get cart
export const getCart = async () => {
  const response = await api.get(API_URL);
  return response.data;
};

// Add to cart
export const addToCart = async (data) => {
  const response = await api.post(API_URL, data);
  return response.data;
};

// Update cart item
export const updateCartItem = async (productId, data) => {
  const response = await api.put(`${API_URL}/${productId}`, data);
  return response.data;
};

// Remove from cart
export const removeFromCart = async (productId) => {
  const response = await api.delete(`${API_URL}/${productId}`);
  return response.data;
};

// Clear cart
export const clearCart = async () => {
  const response = await api.delete(API_URL);
  return response.data;
};
