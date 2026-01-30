// Dashboard page
// Protected page - only logged-in users can see this

'use client';

import { useUser } from '@/lib/hooks/useUser';
import { useAuth } from '@/lib/hooks/useAuth';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import Button from '@/components/ui/Button';
import Alert from '@/components/ui/Alert';

function DashboardContent() {
  const { user, isLoading } = useUser();
  const { logout } = useAuth();

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <Button onClick={logout} className="bg-red-600 hover:bg-red-700">
              Logout
            </Button>
          </div>

          {/* User info */}
          <div className="border-t pt-6">
            <h2 className="text-xl font-semibold mb-4">Your Profile</h2>

            <div className="space-y-3">
              <div>
                <span className="font-medium text-gray-700">Email:</span>
                <span className="ml-2 text-gray-900">{user?.email}</span>
              </div>

              <div>
                <span className="font-medium text-gray-700">User ID:</span>
                <span className="ml-2 text-gray-900 font-mono text-sm">{user?.id}</span>
              </div>

              <div>
                <span className="font-medium text-gray-700">Email Verified:</span>
                <span className="ml-2">
                  {user?.isVerified ? (
                    <span className="text-green-600 font-medium">✓ Verified</span>
                  ) : (
                    <span className="text-red-600 font-medium">✗ Not Verified</span>
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Show alert if email not verified */}
        {user && !user.isVerified && (
          <Alert
            type="info"
            message="Please verify your email to access all features. Check your inbox for the verification link."
          />
        )}

        {/* Welcome message */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-xl font-semibold mb-4">Welcome to PeakCart! 🎉</h2>
          <p className="text-gray-600">
            You are now logged in. This is a protected page that only authenticated users can access.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  );
}
