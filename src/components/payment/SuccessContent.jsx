"use client";
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { FiCheckCircle, FiXCircle, FiLoader } from 'react-icons/fi';

export default function SuccessContent() {
    const searchParams = useSearchParams();
    const bookingId = searchParams.get('bookingId');
    const [status, setStatus] = useState('processing');

    useEffect(() => {
        if (bookingId) {
            confirmBookingPayment();
        } else {
            setStatus('error');
        }
    }, [bookingId]);

    const confirmBookingPayment = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await fetch('/api/payments/confirm', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ bookingId })
            });

            if (res.ok) {
                setStatus('success');
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error('Error confirming payment:', error);
            setStatus('error');
        }
    };

    return (
        <div className="bg-white p-10 rounded-3xl shadow-lg max-w-md w-full text-center border border-gray-100">
            {status === 'processing' && (
                <div className="flex flex-col items-center">
                    <FiLoader className="animate-spin text-blue-600 text-6xl mb-4" />
                    <h2 className="text-2xl font-bold text-gray-800">Verifying Payment...</h2>
                    <p className="text-gray-500 mt-2">Please wait while we confirm your transaction securely.</p>
                </div>
            )}

            {status === 'success' && (
                <div className="flex flex-col items-center">
                    <div className="bg-green-100 text-green-600 p-4 rounded-full mb-6">
                        <FiCheckCircle className="text-6xl" />
                    </div>
                    <h2 className="text-3xl font-black text-gray-900 mb-2">Payment Successful!</h2>
                    <p className="text-gray-600 mb-8">Your transaction has been completed and your booking is now confirmed.</p>
                    <Link href="/dashboard/tenant" className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition w-full block shadow-md shadow-blue-200">
                        Go to Dashboard
                    </Link>
                </div>
            )}

            {status === 'error' && (
                <div className="flex flex-col items-center">
                    <div className="bg-red-100 text-red-600 p-4 rounded-full mb-6">
                        <FiXCircle className="text-6xl" />
                    </div>
                    <h2 className="text-3xl font-black text-gray-900 mb-2">Something went wrong</h2>
                    <p className="text-gray-600 mb-8">We couldn't verify your payment. Please contact support or try again.</p>
                    <Link href="/dashboard/tenant" className="bg-gray-200 text-gray-800 px-8 py-3 rounded-xl font-bold hover:bg-gray-300 transition w-full block">
                        Return to Dashboard
                    </Link>
                </div>
            )}
        </div>
    );
}
