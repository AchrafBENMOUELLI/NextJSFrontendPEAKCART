'use client';

import Link from 'next/link';
import { useUser } from '../../lib/hooks/useUser';
import { useAuth } from '../../lib/hooks/useAuth';
import ProtectedRoute from '../../components/auth/ProtectedRoute';
import Button from '../../components/ui/Button';
import FormProductCard from '@/components/product/FormProductCard';

export default function DashboardPage() {
  const { user, isLoading } = useUser();
  const { logout } = useAuth();

  if (isLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-800">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen flex flex-col items-center justify-start bg-gray-800 p-4 space-y-6">
        {/* User info card */}
        <div className="bg-gray-900 rounded-lg shadow-lg p-6 w-full max-w-md text-center space-y-3">
          <h1 className="text-2xl font-bold mb-4 text-white">Dashboard</h1>
          <p className="mb-2 text-white">
            <span className="font-medium">Email:</span> {user.email}
          </p>
          <p className="mb-4 text-white">
            <span className="font-medium">User ID:</span> {user.id}
          </p>
          <Button onClick={logout} className="bg-red-600 hover:bg-red-700 text-white w-full">
            Logout
          </Button>
          {/* Button to go to products page */}
          <Link href="/products">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white w-full">
              View Products
            </Button>
          </Link>
        </div>

        {/* Form to create product */}
        <div className="w-full max-w-md">
          <FormProductCard />
        </div>
      </div>
    </ProtectedRoute>
  );
}
