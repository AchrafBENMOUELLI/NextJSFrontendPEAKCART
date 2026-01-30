// Home page
// Landing page with links to login and register

import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="max-w-2xl text-center">
        {/* Logo/Title */}
        <h1 className="text-6xl font-bold text-gray-900 mb-4">
          🛒 PeakCart
        </h1>

        {/* Subtitle */}
        <p className="text-xl text-gray-600 mb-8">
          Your Ultimate E-Commerce Platform
        </p>

        {/* Description */}
        <p className="text-lg text-gray-700 mb-12">
          Start shopping with us today! Register for a new account or login to continue.
        </p>

        {/* Action buttons */}
        <div className="flex gap-4 justify-center">
          <Link href="/register">
            <Button className="px-8 py-3 text-lg">
              Get Started
            </Button>
          </Link>

          <Link href="/login">
            <Button className="px-8 py-3 text-lg bg-gray-600 hover:bg-gray-700">
              Login
            </Button>
          </Link>
        </div>

        {/* Features */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-3">🔒</div>
            <h3 className="font-semibold text-lg mb-2">Secure</h3>
            <p className="text-gray-600 text-sm">Your data is protected with industry-standard security</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="font-semibold text-lg mb-2">Fast</h3>
            <p className="text-gray-600 text-sm">Lightning-fast shopping experience</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="text-4xl mb-3">💎</div>
            <h3 className="font-semibold text-lg mb-2">Quality</h3>
            <p className="text-gray-600 text-sm">Premium products at the best prices</p>
          </div>
        </div>
      </div>
    </div>
  );
}
