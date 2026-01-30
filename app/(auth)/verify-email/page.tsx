// Verify Email page
// User clicks link in email and comes here with token

'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '@/lib/hooks/useAuth';
import Alert from '@/components/ui/Alert';
import Button from '@/components/ui/Button';
import Link from 'next/link';

export default function VerifyEmailPage() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token'); // Get token from URL (?token=xxx)

  const { verifyEmail, isVerifying, verifyError } = useAuth();
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    // If there's a token in the URL, verify it automatically
    if (token) {
      verifyEmail({ token });
      setSuccess(true);
    }
  }, [token, verifyEmail]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-6 text-center">Email Verification</h2>

        {/* Loading state */}
        {isVerifying && (
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Verifying your email...</p>
          </div>
        )}

        {/* Success message */}
        {success && !isVerifying && !verifyError && (
          <>
            <Alert type="success" message="Email verified successfully! You can now login." />
            <Link href="/login">
              <Button className="mt-4">Go to Login</Button>
            </Link>
          </>
        )}

        {/* Error message */}
        {verifyError && (
          <>
            <Alert
              type="error"
              message={verifyError?.message || 'Verification failed. Token may be invalid or expired.'}
            />
            <Link href="/register">
              <Button className="mt-4">Back to Register</Button>
            </Link>
          </>
        )}

        {/* No token in URL */}
        {!token && !isVerifying && (
          <>
            <Alert type="info" message="Please click the verification link in your email." />
            <Link href="/login">
              <Button className="mt-4">Go to Login</Button>
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
