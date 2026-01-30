// This file handles saving the JWT token in the browser
// It's like a safe where we store our "key" (token)

const TOKEN_KEY = 'auth_token';

// Save token to browser storage
export const saveToken = (token: string): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(TOKEN_KEY, token);
  }
};

// Get token from browser storage
export const getToken = (): string | null => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem(TOKEN_KEY);
  }
  return null;
};

// Remove token (when user logs out)
export const removeToken = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(TOKEN_KEY);
  }
};

// Check if user is logged in
export const isAuthenticated = (): boolean => {
  return !!getToken();
};
