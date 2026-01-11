'use client';

import { useSession } from 'next-auth/react';
import Link from 'next/link';

export default function AuthSection() {
  const { data: session, status } = useSession();

  // Show only if user is not authenticated
  if (status === 'authenticated') {
    return null;
  }

  return (
    <div className="bg-green-600 text-white py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-4">Join Thousands of Happy Customers</h2>
        <p className="text-xl mb-8">Sign up for exclusive deals and updates</p>
        <Link href="/register" className="bg-white text-green-600 px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition duration-300">
          Sign Up Today
        </Link>
      </div>
    </div>
  );
}

