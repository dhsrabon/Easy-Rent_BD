"use client";

import Link from 'next/link';

export default function SuccessPageLegacy() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-sm border border-gray-100 p-8 text-center">
        <h1 className="text-2xl font-black text-gray-900 mb-3">Payment Completed</h1>
        <p className="text-gray-600 mb-6">Your payment flow has finished successfully. You can continue to your dashboard.</p>
        <Link href="/dashboard/tenant" className="inline-flex items-center justify-center rounded-xl bg-blue-600 px-5 py-3 font-bold text-white hover:bg-blue-700">
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}
