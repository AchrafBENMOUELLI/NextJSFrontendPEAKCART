// Login form component
// User enters email and password to login

'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/hooks/useAuth';
import Input from '../ui/Input';
import Button from '../ui/Button';
import Alert from '../ui/Alert';

export default function LoginForm() {
  // Form state (what user types)
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Get login function from our hook
  const { login, isLoggingIn, loginError } = useAuth();

  // When form is submitted
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // Don't refresh page

    // Call login function
    login({ email, password });
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

      {/* Show error if login fails */}
      {loginError && (
        <Alert
          type="error"
          message={loginError?.message || 'Login failed. Please try again.'}
        />
      )}

      <form onSubmit={handleSubmit}>
        {/* Email input */}
        <Input
          label="Email"
          type="email"
          name="email"
          placeholder="your@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {/* Password input */}
        <Input
          label="Password"
          type="password"
          name="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {/* Submit button */}
        <Button
          type="submit"
          isLoading={isLoggingIn}
        >
          Login
        </Button>
      </form>

      {/* Link to register */}
      <p className="text-center mt-4 text-sm text-gray-600">
        Don't have an account?{' '}
        <a href="/register" className="text-blue-600 hover:underline">
          Register here
        </a>
      </p>
    </div>
  );
}
