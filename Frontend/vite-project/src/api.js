/**
 * Centralized API Configuration
 * Uses relative URLs that leverage the Vite proxy configured in vite.config.js
 */

const API_BASE_URL = "/api";

export const API_ENDPOINTS = {
  // Products
  PRODUCTS_LIST: `${API_BASE_URL}/product/list`,
  PRODUCT_ADD: `${API_BASE_URL}/product/add`,
  PRODUCT_REMOVE: `${API_BASE_URL}/product/remove`,
  PRODUCT_SINGLE: (id) => `${API_BASE_URL}/product/single/${id}`,
  
  // Reservations
  RESERVATIONS_ADD: `${API_BASE_URL}/reservation/add`,
  RESERVATIONS_LIST: `${API_BASE_URL}/reservation/list`,
  
  // Users
  USER_LOGIN: `${API_BASE_URL}/user/login`,
  USER_REGISTER: `${API_BASE_URL}/user/register`,
};

export default API_BASE_URL;
