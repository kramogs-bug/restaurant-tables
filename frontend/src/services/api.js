// frontend/src/services/api.js
import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const tablesAPI = {
  // Get all tables (public)
  getTables: async () => {
    const response = await api.get('/tables');
    return response.data;
  },

  // Update table status (admin only)
  updateTableStatus: async (tableId, status) => {
    const response = await api.put(`/tables/${tableId}`, { status });
    return response.data;
  },

  // Login
  login: async (username, password) => {
    const response = await axios.post(`${API_BASE_URL}/auth/login`, {
      username,
      password,
    });
    return response.data;
  },
};

export default api;