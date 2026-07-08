"use client";
import { FiHome, FiCalendar, FiDollarSign, FiCheckCircle, FiClock, FiXCircle } from 'react-icons/fi';

// Dummy Data (পরে আপনি ব্যাকএন্ড থেকে এই ডাটাগুলো আনবেন)
const mockBookings = [
    {
        id: "BK-7829",
        propertyName: "Luxury Modern Apartment",
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=150",
        date: "15 Aug 2026",
        amount: 1200,
        bookingStatus: "Approved",
        paymentStatus: "Paid"
    },
    {
        id: "BK-7830",
        propertyName: "Cozy Downtown Studio",
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=150",
        date: "20 Aug 2026",
        amount: 850,
        bookingStatus: "Pending",
        paymentStatus: "Pending"
    },
    {
        id: "BK-7831",
        propertyName: "Riverside Villa",
        image: "https://images.unsplash.com/photo-1484154218962-a197022b5958?auto=format&fit=crop&q=80&w=150",
        date: "10 Sep 2026",
        amount: 2500,
        bookingStatus: "Rejected",
        paymentStatus: "Refunded"
    }
];

export default function MyBookingsPage() {
    
    // Status color badge function
    const getStatusBadge = (status) => {
        switch (status) {
            case 'Approved':
            case 'Paid':
                return <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold flex items-center gap-1 w-fit"><FiCheckCircle /> {status}</span>;
            case 'Pending':
                return <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold flex items-center gap-1 w-fit"><FiClock /> {status}</span>;
            case 'Rejected':
            case 'Refunded':
                return <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold flex items-center gap-1 w-fit"><FiXCircle /> {status}</span>;
            default:
                return <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-bold">{status}</span>;
        }
    };

    return (
        <div className="p-4 md:p-8 w-full bg-gray-50 min-h-screen">
            
            {/* Header Section */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">My Bookings</h1>
                <p className="text-gray-500">Manage and view all your property reservations here.</p>
            </div>

            {/* Table Section */}
            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm uppercase tracking-wider">
                                <th className="p-6 font-semibold">Property</th>
                                <th className="p-6 font-semibold">Booking Date</th>
                                <th className="p-6 font-semibold">Amount</th>
                                <th className="p-6 font-semibold">Booking Status</th>
                                <th className="p-6 font-semibold">Payment Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {mockBookings.map((booking) => (
                                <tr key={booking.id} className="hover:bg-gray-50/50 transition-colors">
                                    
                                    {/* Property Name & Image */}
                                    <td className="p-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-16 h-12 rounded-xl overflow-hidden bg-gray-200 shrink-0">
                                                <img src={booking.image} alt={booking.propertyName} className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-900">{booking.propertyName}</h3>
                                                <p className="text-xs text-gray-500 mt-0.5">ID: {booking.id}</p>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Date */}
                                    <td className="p-6 text-gray-600 font-medium">
                                        <div className="flex items-center gap-2">
                                            <FiCalendar className="text-gray-400" />
                                            {booking.date}
                                        </div>
                                    </td>

                                    {/* Amount */}
                                    <td className="p-6">
                                        <div className="font-bold text-gray-900 flex items-center gap-1">
                                            <FiDollarSign className="text-gray-400" />
                                            {booking.amount}
                                        </div>
                                    </td>

                                    {/* Booking Status */}
                                    <td className="p-6">
                                        {getStatusBadge(booking.bookingStatus)}
                                    </td>

                                    {/* Payment Status */}
                                    <td className="p-6">
                                        {getStatusBadge(booking.paymentStatus)}
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                
                {/* Empty State (Optional: Use this when data length is 0) */}
                {mockBookings.length === 0 && (
                    <div className="p-12 text-center flex flex-col items-center justify-center">
                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                            <FiHome size={32} className="text-gray-400" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">No bookings found</h3>
                        <p className="text-gray-500">You haven't booked any properties yet.</p>
                    </div>
                )}
            </div>
        </div>
    );
}