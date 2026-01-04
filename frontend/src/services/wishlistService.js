
// src/services/wishlistService.js
import api from './api';

const API_URL = '/wishlist';

// Get wishlist
export const getWishlist = async () => {
  const response = await api.get(API_URL);
  return response.data;
};

// Add to wishlist
export const addToWishlist = async (productId) => {
  const response = await api.post(API_URL, { productId });
  return response.data;
};

// Remove from wishlist
export const removeFromWishlist = async (productId) => {
  const response = await api.delete(`${API_URL}/${productId}`);
  return response.data;
};
