"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { toast } from 'react-hot-toast';
import { apiUrl } from '@/lib/utils';

export default function TenantDashboard() {
    const [user, setUser] = useState(null);
    const [bookings, setBookings] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchMyBookings = async () => {
        setIsLoading(true);
        try {
            const token = localStorage.getItem('token');
            const response = await fetch(apiUrl('/api/bookings/my-bookings'), {
                cache: 'no-store', 
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Cache-Control': 'no-cache'
                }
            });

            const contentType = response.headers.get("content-type");

            if (contentType && contentType.indexOf("application/json") !== -1) {
                const data = await response.json();

                if (response.ok) {
                    setBookings(data);
                } else {
                    setError(data.message || "Failed to load bookings");
                }
            } else {
                setError("Server Error: API Route not found or Backend is down.");
            }
        } catch (err) {
            console.error("Error fetching bookings:", err);
            setError("Something went wrong while fetching data.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem('user'));
        if (storedUser) setUser(storedUser);
        fetchMyBookings();

        const handleVisibility = () => {
            if (!document.hidden) {
                fetchMyBookings();
            }
        };

        window.addEventListener('visibilitychange', handleVisibility);
        return () => window.removeEventListener('visibilitychange', handleVisibility);
    }, []);

    const handlePayment = async (booking) => {
        try {
            const token = localStorage.getItem('token');

            const res = await fetch(apiUrl('/api/payments/create-checkout-session'), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    bookingId: booking._id,
                    amount: booking.propertyId?.rent,
                    propertyName: booking.propertyId?.title || "Property Rent"
                }),
            });

            if (!res.ok) {
                const errorData = await res.json().catch(() => ({}));
                throw new Error(errorData.error || "Payment session creation failed");
            }

            const session = await res.json();

            if (session.url) {
                window.location.href = session.url;
            } else {
                toast.error('পেমেন্ট পেজ তৈরি করা যায়নি!');
            }

        } catch (error) {
            console.error("Payment Error:", error);
            toast.error('পেমেন্ট সিস্টেমে সমস্যা হয়েছে: ' + error.message);
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'Paid': return 'bg-blue-100 text-blue-700'; 
            case 'Approved': return 'bg-green-100 text-green-700';
            case 'Rejected': return 'bg-red-100 text-red-700';
            default: return 'bg-orange-100 text-orange-700'; 
        }
    };

    if (isLoading) {
        return <div className="p-8 text-center text-gray-500 font-medium animate-pulse">Loading Dashboard...</div>;
    }

    return (
        <div className="p-6 md:p-10 min-h-screen bg-gray-50">
            <h1 className="text-3xl font-black text-gray-900 mb-2">
                Welcome, {user?.name || 'Tenant'}!
            </h1>
            <p className="text-gray-600 mb-8">Here is an overview of your property bookings and activities.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Total Bookings</h3>
                    <p className="text-4xl font-black text-blue-600 mt-2">{bookings.length}</p>
                </div>
                <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Approved</h3>
                    <p className="text-4xl font-black text-green-600 mt-2">
                        {bookings.filter(b => b.status === 'Approved').length}
                    </p>
                </div>
                <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
                    <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Pending</h3>
                    <p className="text-4xl font-black text-orange-600 mt-2">
                        {bookings.filter(b => b.status === 'Pending').length}
                    </p>
                </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <h2 className="text-xl font-bold text-gray-900">My Recent Bookings</h2>
                    <Link href="/properties" className="text-sm font-bold text-blue-600 hover:underline">
                        Browse Properties &rarr;
                    </Link>
                </div>
                
                <div className="p-6">
                    {error ? (
                        <p className="text-red-500 text-center font-bold bg-red-50 p-4 rounded-lg">{error}</p>
                    ) : bookings.length === 0 ? (
                        <div className="text-center py-10">
                            <p className="text-gray-500 mb-4">You haven't booked any properties yet.</p>
                            <Link href="/properties" className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition">
                                Explore Properties
                            </Link>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="text-gray-500 text-sm border-b border-gray-100">
                                        <th className="pb-4 font-semibold">Property Title</th>
                                        <th className="pb-4 font-semibold">Location</th>
                                        <th className="pb-4 font-semibold">Rent (Monthly)</th>
                                        <th className="pb-4 font-semibold">Status</th>
                                        <th className="pb-4 font-semibold text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {bookings.map((booking) => (
                                        <tr key={booking._id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                                            <td className="py-4 font-medium text-gray-900">
                                                {booking.propertyId?.title || "Property Unavailable"}
                                            </td>
                                            <td className="py-4 text-gray-600">
                                                {booking.propertyId?.location || "N/A"}
                                            </td>
                                            <td className="py-4 text-gray-900 font-bold">
                                                ৳ {booking.propertyId?.rent || "0"}
                                            </td>
                                            <td className="py-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(booking.status)}`}>
                                                    {booking.status}
                                                </span>
                                            </td>
                                            <td className="py-4 text-right">
                                                {booking.status === 'Approved' && (
                                                    <button 
                                                        onClick={() => handlePayment(booking)}
                                                        className="bg-blue-600 text-white px-5 py-2 rounded-lg text-sm font-bold hover:bg-blue-700 shadow-md transition"
                                                    >
                                                        Pay Now
                                                    </button>
                                                )}
                                                
                                                {/* ফরমাল লেআউট: স্ট্যাটাসের নিচে ট্রানজেকশন আইডি */}
                                                {booking.status === 'Paid' && (
                                                    <div className="flex flex-col items-end gap-2">
                                                        <span className="text-green-700 font-bold text-sm bg-green-50 px-4 py-1.5 rounded-lg border border-green-200 shadow-sm flex items-center gap-1.5">
                                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                            </svg>
                                                            Payment Done
                                                        </span>
                                                        
                                                        {booking.transactionId && booking.transactionId !== "N/A" && (
                                                            <div 
                                                                className="flex items-center gap-1 bg-gray-50 border border-gray-200 px-2 py-0.5 rounded-md cursor-help w-max"
                                                                title={`Full Transaction ID: ${booking.transactionId}`}
                                                            >
                                                                <span className="text-[9px] text-gray-400 uppercase font-bold">TXN ID:</span>
                                                                <span className="text-[10px] text-gray-600 font-mono font-semibold">
                                                                    {booking.transactionId.substring(0, 12)}...
                                                                </span>
                                                            </div>
                                                        )}
                                                    </div>
                                                )}
                                                
                                                {booking.status === 'Pending' && (
                                                    <span className="text-gray-400 text-sm italic pr-2">Wait for Approval</span>
                                                )}
                                                
                                                {booking.status === 'Rejected' && (
                                                    <span className="text-red-400 text-sm italic pr-2">Rejected</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}