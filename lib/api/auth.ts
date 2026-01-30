// This file has all the functions that talk to our backend
// Each function is like making a phone call to the backend

import api from '../utils/axios';
import {
  RegisterData,
  LoginData,
  AuthResponse,
  VerifyEmailData,
  User
} from '@/types/auth';

// Register a new user
export const registerUser = async (data: RegisterData): Promise<AuthResponse> => {
  const response = await api.post('/auth/register', data);
  return response.data;
};

// Login existing user
export const loginUser = async (data: LoginData): Promise<AuthResponse> => {
  const response = await api.post('/auth/login', data);
  return response.data;
};

// Verify email with token from email link
export const verifyEmail = async (data: VerifyEmailData): Promise<{ message: string }> => {
  const response = await api.post('/auth/verify-email', data);
  return response.data;
};

// Get current logged-in user info
export const getCurrentUser = async (): Promise<User> => {
  const response = await api.get('/auth/me');
  return response.data;
};

// Logout (just clear token on frontend)
export const logoutUser = async (): Promise<void> => {
  // Could call backend logout endpoint if you have one
  // For now, we'll just clear the token in the hook
};
