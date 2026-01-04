
// src/services/reviewService.js
import api from './api';

// Get product reviews
export const getProductReviews = async (productId, params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  const response = await api.get(`/reviews/${productId}?${queryString}`);
  return response.data;
};

// Create review
export const createReview = async (productId, reviewData) => {
  const response = await api.post(`/reviews/${productId}`, reviewData);
  return response.data;
};

// Update review
export const updateReview = async (id, reviewData) => {
  const response = await api.put(`/reviews/${id}`, reviewData);
  return response.data;
};

// Delete review
export const deleteReview = async (id) => {
  const response = await api.delete(`/reviews/${id}`);
  return response.data;
};
