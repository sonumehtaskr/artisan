
// src/services/orderService.js
import api from './api';

const API_URL = '/orders';

// Create order
export const createOrder = async (orderData) => {
  const response = await api.post(API_URL, orderData);
  return response.data;
};

// Get user orders
export const getOrders = async () => {
  const response = await api.get(API_URL);
  return response.data;
};

// Get single order
export const getOrder = async (id) => {
  const response = await api.get(`${API_URL}/${id}`);
  return response.data;
};

// Get artisan orders (artisan only)
export const getArtisanOrders = async () => {
  const response = await api.get(`${API_URL}/artisan`);
  return response.data;
};

// Update order status (artisan/admin only)
export const updateOrderStatus = async (id, data) => {
  const response = await api.put(`${API_URL}/${id}`, data);
  return response.data;
};
