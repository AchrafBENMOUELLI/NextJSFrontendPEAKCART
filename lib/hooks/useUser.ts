// This hook gets the current user's information
// It automatically fetches when the component loads!

'use client';

import { useQuery } from '@tanstack/react-query';
import { getCurrentUser } from '../api/auth';
import { isAuthenticated } from '../utils/authStorage';

export const useUser = () => {
  // useQuery = for FETCHING data (not changing it)
  // It automatically:
  // 1. Fetches data when component mounts
  // 2. Caches the result
  // 3. Re-fetches when needed

  const query = useQuery({
    queryKey: ['user'], // Unique name for this query
    queryFn: getCurrentUser, // Function to fetch user
    enabled: isAuthenticated(), // Only fetch if user has token
    retry: false, // Don't retry if it fails (user might not be logged in)
  });

  return {
    user: query.data, // The user data (undefined if loading/error)
    isLoading: query.isLoading, // True while fetching
    isError: query.isError, // True if fetch failed
    error: query.error, // Error object
    refetch: query.refetch, // Function to manually refetch
  };
};
