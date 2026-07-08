"use client";
import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { toast } from 'react-hot-toast';
import { apiUrl } from '@/lib/utils';

function SuccessContent() {
    const searchParams = useSearchParams();
    const bookingId = searchParams.get('bookingId');
    // 🛠️ URL থেকে transactionId নেওয়া হলো
    const transactionId = searchParams.get('transactionId'); 
    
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
            
            if (!token) {
                toast.error('Error: Token পাওয়া যায়নি! দয়া করে আবার লগইন করুন।');
                setStatus('error');
                return;
            }

            // ব্যাকএন্ডে রিকোয়েস্ট পাঠানো হচ্ছে
            const res = await fetch(apiUrl('/api/payments/confirm'), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                // 🛠️ বডিতে bookingId এর পাশাপাশি transactionId পাঠানো হচ্ছে
                body: JSON.stringify({ bookingId, transactionId })
            });

            const data = await res.json();

            if (res.ok) {
                setStatus('success');
            } else {
                toast.error('Backend Error: ' + (data.message || data.error));
                setStatus('error');
            }
        } catch (error) {
            console.error("Frontend Fetch Error:", error);
            toast.error('Network Error: ব্যাকএন্ডের সাথে কানেক্ট করা যাচ্ছে না!');
            setStatus('error');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-6">
            <div className="bg-white p-10 rounded-3xl shadow-lg max-w-md w-full text-center border border-gray-100">
                
                {status === 'processing' && (
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-4">Verifying Payment...</h2>
                        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-600 mx-auto"></div>
                    </div>
                )}

                {status === 'success' && (
                    <div>
                        <div className="bg-green-100 text-green-600 h-20 w-20 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl font-bold">✔</div>
                        <h2 className="text-3xl font-black text-gray-900 mb-2">Payment Successful!</h2>
                        <p className="text-gray-600 mb-6">Your transaction has been completed and your booking is confirmed.</p>
                        
                        {/* 🛠️ ইউজারকে ট্রানজেকশন আইডি দেখানো হচ্ছে */}
                        {transactionId && (
                            <div className="bg-gray-100 py-2 px-4 rounded-lg mb-8 inline-block">
                                <span className="text-sm text-gray-500">Transaction ID: </span>
                                <span className="font-mono font-bold text-gray-800">
                                    {transactionId.substring(0, 15)}...
                                </span>
                            </div>
                        )}

                        <Link href="/dashboard/tenant" className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 w-full block shadow-md shadow-blue-200">
                            Go to Dashboard
                        </Link>
                    </div>
                )}

                {status === 'error' && (
                    <div>
                        <div className="bg-red-100 text-red-600 h-20 w-20 rounded-full flex items-center justify-center mx-auto mb-6 text-4xl font-bold">✖</div>
                        <h2 className="text-3xl font-black text-gray-900 mb-2">Something went wrong</h2>
                        <p className="text-gray-600 mb-8">We couldn't verify your payment. Please check the alert message.</p>
                        <Link href="/dashboard/tenant" className="bg-gray-200 text-gray-800 px-8 py-3 rounded-xl font-bold hover:bg-gray-300 w-full block">
                            Return to Dashboard
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}

export default function SuccessPage() {
    return (
        <Suspense fallback={<div className="text-center p-10 font-bold text-blue-600">Loading Payment Details...</div>}>
            <SuccessContent />
        </Suspense>
    );
}