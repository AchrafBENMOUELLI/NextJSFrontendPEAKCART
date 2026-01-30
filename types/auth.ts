// This file defines the "shape" of our data
// Think of it like a blueprint

// What a User looks like
export interface User {
  id: string;
  email: string;
  isVerified: boolean;
}

// What we send when registering
export interface RegisterData {
  email: string;
  password: string;
}

// What we send when logging in
export interface LoginData {
  email: string;
  password: string;
}

// What the backend sends us after login/register
export interface AuthResponse {
  access_token: string; // Changed from accessToken to access_token
  user?: User;
}

// What we send to verify email
export interface VerifyEmailData {
  token: string;
}
