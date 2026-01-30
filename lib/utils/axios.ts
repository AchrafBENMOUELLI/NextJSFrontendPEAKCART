// This file creates our "messenger" that talks to the backend
// It automatically adds the JWT token to every request

import axios from 'axios';
import { getToken } from '../utils/authStorage';

// Create axios instance with base URL
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000', // Your NestJS backend URL
  headers: {
    'Content-Type': 'application/json',
  },
});

// Before every request, add the token automatically
api.interceptors.request.use(
  (config) => {
    const token = getToken();

    // If we have a token, add it to the request
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors (like 401 Unauthorized)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // If backend says "unauthorized", token might be invalid
    if (error.response?.status === 401) {
      // Token is invalid, could redirect to login here
      console.log('Unauthorized - token might be invalid');
    }
    return Promise.reject(error);
  }
);

export default api;
