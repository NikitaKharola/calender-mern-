
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const authService = {
  // Register user
  register: async (name, email, password, passwordConfirm) => {
    const response = await axios.post(`${API_URL}/auth/register`, {
      name,
      email,
      password,
      passwordConfirm
    });
    return response.data;
  },

  // Login user
  login: async (email, password) => {
    const response = await axios.post(`${API_URL}/auth/login`, {
      email,
      password
    });
    return response.data;
  },

  // Get current user from token
  getCurrentUser: () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  },

  // Get auth token
  getToken: () => {
    return localStorage.getItem('token');
  },

  // Logout
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem('token');
  }
};

export default authService;

