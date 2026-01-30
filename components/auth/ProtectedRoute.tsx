// ProtectedRoute component
// Wraps pages that need login - if not logged in, redirects to login page

'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated } from '@/lib/utils/authStorage';
import { useUser } from '@/lib/hooks/useUser';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter();
  const { user, isLoading } = useUser();

  useEffect(() => {
    // If no token, redirect to login
    if (!isAuthenticated()) {
      router.push('/login');
    }
  }, [router]);

  // While checking if user is logged in
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // If not logged in, show nothing (will redirect)
  if (!isAuthenticated() || !user) {
    return null;
  }

  // If logged in, show the page
  return <>{children}</>;
}
