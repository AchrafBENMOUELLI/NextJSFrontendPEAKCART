// This hook gives us easy functions to login, register, and logout
// It's like having a remote control for authentication!

'use client';

import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { loginUser, registerUser, verifyEmail } from '../api/auth';
import { saveToken, removeToken } from '../utils/authStorage';
import { LoginData, RegisterData, VerifyEmailData } from '@/types/auth';

export const useAuth = () => {
  const router = useRouter();

  // LOGIN MUTATION
  // useMutation = for actions that CHANGE data (login, register, delete, etc.)
  const loginMutation = useMutation({
    mutationFn: loginUser, // The function to call
    onSuccess: (data) => {
      // When login succeeds:
      console.log('Login response:', data); // Debug
      saveToken(data.access_token); // Changed from accessToken to access_token
      router.push('/dashboard'); // Go to dashboard
    },
    onError: (error: any) => {
      // When login fails:
      console.error('Login failed:', error.response?.data?.message || 'An error occurred');
    },
  });

  // REGISTER MUTATION
  const registerMutation = useMutation({
    mutationFn: registerUser,
    onSuccess: (data) => {
      // When registration succeeds:
      // Don't save token yet - user needs to verify email first
      console.log('Registration successful! Check your email to verify.');
      router.push('/verify-email');
    },
    onError: (error: any) => {
      // Log the full error to see what's happening
      console.error('Full error:', error);
      console.error('Error response:', error.response);
      console.error('Error message:', error.response?.data?.message);
      console.error('Registration failed:', error.response?.data?.message || error.message || 'An error occurred');
    },
  });

  // VERIFY EMAIL MUTATION
  const verifyEmailMutation = useMutation({
    mutationFn: verifyEmail,
    onSuccess: () => {
      console.log('Email verified successfully!');
      router.push('/login'); // Now they can login
    },
    onError: (error: any) => {
      console.error('Verification failed:', error.response?.data?.message || 'Invalid token');
    },
  });

  // LOGOUT FUNCTION (simple, just clears token)
  const logout = () => {
    removeToken(); // Remove token from storage
    router.push('/login'); // Go back to login page
  };

  // Return everything so components can use it
  return {
    // Login
    login: (data: LoginData) => loginMutation.mutate(data),
    isLoggingIn: loginMutation.isPending,
    loginError: loginMutation.error,

    // Register
    register: (data: RegisterData) => registerMutation.mutate(data),
    isRegistering: registerMutation.isPending,
    registerError: registerMutation.error,

    // Verify Email
    verifyEmail: (data: VerifyEmailData) => verifyEmailMutation.mutate(data),
    isVerifying: verifyEmailMutation.isPending,
    verifyError: verifyEmailMutation.error,

    // Logout
    logout,
  };
};
