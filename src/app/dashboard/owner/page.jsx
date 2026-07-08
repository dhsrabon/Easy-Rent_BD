"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FiDollarSign, FiHome, FiCheckSquare, FiPlus, FiArrowRight, FiList } from 'react-icons/fi';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { apiUrl } from '@/lib/utils';

export default function OwnerDashboard() {
    const [isLoading, setIsLoading] = useState(true);
    const [stats, setStats] = useState({ totalEarnings: 0, totalProperties: 0, totalBookings: 0 });
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setIsLoading(true);
        const token = localStorage.getItem('token');
        try {
            const [propsRes, booksRes] = await Promise.all([
                fetch(apiUrl('/api/properties/my-properties'), { headers: { 'Authorization': `Bearer ${token}` } }),
                fetch(apiUrl('/api/bookings/owner-bookings'), { headers: { 'Authorization': `Bearer ${token}` } })
            ]);

            const properties = await propsRes.json();
            const bookingsData = await booksRes.json();

            let totalEarnings = 0;
            bookingsData.forEach(b => { 
                if (b.status === 'Approved' || b.status === 'Paid') {
                    totalEarnings += b.propertyId?.rent || 0; 
                }
            });

            setStats({ 
                totalProperties: properties.length || 0, 
                totalBookings: bookingsData.length || 0, 
                totalEarnings 
            });
            setBookings(bookingsData.slice(0, 5));
            setIsLoading(false);
        } catch (err) {
            console.error("Dashboard Fetch Error:", err);
            setIsLoading(false);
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

    if (isLoading) return <div className="flex justify-center items-center h-screen font-bold text-blue-600 animate-pulse">Loading Dashboard...</div>;

    return (
        <div className="p-6 md:p-10 bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
                <div>
                    <h1 className="text-3xl font-black text-gray-900">Owner Dashboard</h1>
                    <p className="text-gray-500">Manage your property business effortlessly.</p>
                </div>
                
                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 mt-4 md:mt-0">
                    <Link href="/dashboard/owner/booking-requests" className="flex items-center gap-2 bg-white text-gray-700 px-6 py-3 rounded-2xl font-bold hover:bg-gray-100 shadow-sm border border-gray-200 transition">
                        Booking Requests
                    </Link>

                    {/* 🛠️ My Properties Button Added Here */}
                    <Link href="/dashboard/owner/my-properties" className="flex items-center gap-2 bg-white text-gray-700 px-6 py-3 rounded-2xl font-bold hover:bg-gray-100 shadow-sm border border-gray-200 transition">
                        <FiList size={18} /> My Properties
                    </Link>

                    <Link href="/dashboard/owner/add-property" className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-blue-700 shadow-lg shadow-blue-200 transition">
                        <FiPlus /> Add New Property
                    </Link>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
                    <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl"><FiDollarSign size={28} /></div>
                    <div><p className="text-gray-400 text-sm">Earnings</p><h2 className="text-2xl font-black">৳ {stats.totalEarnings.toLocaleString()}</h2></div>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
                    <div className="p-4 bg-purple-50 text-purple-600 rounded-2xl"><FiHome size={28} /></div>
                    <div><p className="text-gray-400 text-sm">Properties</p><h2 className="text-2xl font-black">{stats.totalProperties}</h2></div>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
                    <div className="p-4 bg-green-50 text-green-600 rounded-2xl"><FiCheckSquare size={28} /></div>
                    <div><p className="text-gray-400 text-sm">Bookings</p><h2 className="text-2xl font-black">{stats.totalBookings}</h2></div>
                </div>
            </div>

            {/* Recent Bookings */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold">Recent Bookings</h3>
                    <Link href="/dashboard/owner/booking-requests" className="text-blue-600 font-bold flex items-center gap-1 text-sm hover:underline">
                        View All <FiArrowRight />
                    </Link>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-gray-400 text-sm border-b border-gray-100">
                                <th className="pb-3">Tenant</th>
                                <th className="pb-3">Property</th>
                                <th className="pb-3">Status</th>
                                <th className="pb-3">TXN ID</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.length > 0 ? bookings.map(b => (
                                <tr key={b._id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                                    <td className="py-4 font-semibold">{b.tenantId?.name || "Guest"}</td>
                                    <td className="py-4 text-gray-600">{b.propertyId?.title || "N/A"}</td>
                                    <td className="py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(b.status)} whitespace-nowrap`}>
                                            {b.status}
                                        </span>
                                    </td>
                                    <td className="py-4">
                                        {b.status === 'Paid' && b.transactionId && b.transactionId !== "N/A" ? (
                                            <div 
                                                className="flex items-center gap-1 bg-gray-50 border border-gray-200 px-2.5 py-1 rounded-md cursor-help whitespace-nowrap w-max shadow-sm"
                                                title={`Full TXN ID: ${b.transactionId}`}
                                            >
                                                <span className="font-mono text-[11px] text-gray-700 font-bold tracking-wide">
                                                    {b.transactionId.substring(0, 12)}...
                                                </span>
                                            </div>
                                        ) : (
                                            <span className="text-gray-300 text-sm font-semibold pl-2">-</span>
                                        )}
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="4" className="py-8 text-center text-gray-400 font-medium">No bookings found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}