"use client";
import { useState } from 'react';
import { FiCalendar, FiHome, FiUser, FiCheckCircle, FiClock, FiXCircle, FiBriefcase } from 'react-icons/fi';

// Dummy Bookings Data
const initialBookings = [
    {
        id: "BK-9001",
        property: {
            name: "Luxury Modern Apartment",
            image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=150"
        },
        tenant: {
            name: "Sarah Connor",
            email: "sarah@example.com"
        },
        owner: {
            name: "David Owner"
        },
        moveInDate: "01 Oct 2026",
        amount: 18000,
        status: "Approved"
    },
    {
        id: "BK-9002",
        property: {
            name: "Cozy Downtown Studio",
            image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=150"
        },
        tenant: {
            name: "Mike Johnson",
            email: "mike@example.com"
        },
        owner: {
            name: "Alice Smith"
        },
        moveInDate: "15 Oct 2026",
        amount: 12000,
        status: "Pending"
    },
    {
        id: "BK-9003",
        property: {
            name: "Riverside Villa",
            image: "https://images.unsplash.com/photo-1484154218962-a197022b5958?auto=format&fit=crop&q=80&w=150"
        },
        tenant: {
            name: "John Doe",
            email: "john@example.com"
        },
        owner: {
            name: "David Owner"
        },
        moveInDate: "05 Nov 2026",
        amount: 25000,
        status: "Rejected"
    }
];

export default function AdminBookingsPage() {
    const [bookings, setBookings] = useState(initialBookings);

    // Status Badge Generator
    const renderStatus = (status) => {
        switch (status) {
            case 'Approved':
                return <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold flex items-center gap-1 w-fit"><FiCheckCircle /> Approved</span>;
            case 'Pending':
                return <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold flex items-center gap-1 w-fit"><FiClock /> Pending</span>;
            case 'Rejected':
                return <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold flex items-center gap-1 w-fit"><FiXCircle /> Rejected</span>;
            default:
                return null;
        }
    };

    return (
        <div className="p-4 md:p-8 w-full bg-gray-50 min-h-screen pb-20">
            
            {/* Header Section */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">All Bookings</h1>
                <p className="text-gray-500">Monitor all property reservations across the platform.</p>
            </div>

            {/* Table Section */}
            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm uppercase tracking-wider">
                                <th className="p-6 font-semibold">Booking ID & Property</th>
                                <th className="p-6 font-semibold">Tenant Info</th>
                                <th className="p-6 font-semibold">Owner Info</th>
                                <th className="p-6 font-semibold">Move-in Date</th>
                                <th className="p-6 font-semibold">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {bookings.map((booking) => (
                                <tr key={booking.id} className="hover:bg-gray-50/50 transition-colors">
                                    
                                    {/* Booking ID & Property */}
                                    <td className="p-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-16 h-12 rounded-xl overflow-hidden bg-gray-200 shrink-0">
                                                <img src={booking.property.image} alt={booking.property.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <p className="text-xs font-bold text-blue-600 mb-0.5">{booking.id}</p>
                                                <h3 className="font-bold text-gray-900 text-sm">{booking.property.name}</h3>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Tenant Info */}
                                    <td className="p-6">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-gray-900 flex items-center gap-1">
                                                <FiUser className="text-gray-400" /> {booking.tenant.name}
                                            </span>
                                            <span className="text-xs text-gray-500 mt-1">{booking.tenant.email}</span>
                                        </div>
                                    </td>

                                    {/* Owner Info */}
                                    <td className="p-6 text-gray-700 font-medium">
                                        <div className="flex items-center gap-1">
                                            <FiBriefcase className="text-gray-400" /> {booking.owner.name}
                                        </div>
                                    </td>

                                    {/* Move-in Date */}
                                    <td className="p-6 text-gray-600 font-medium text-sm">
                                        <div className="flex items-center gap-2">
                                            <FiCalendar className="text-blue-500" />
                                            {booking.moveInDate}
                                        </div>
                                    </td>

                                    {/* Status Badge */}
                                    <td className="p-6">
                                        {renderStatus(booking.status)}
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Empty State */}
                {bookings.length === 0 && (
                    <div className="p-12 text-center flex flex-col items-center justify-center">
                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                            <FiHome size={32} className="text-gray-300" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">No Bookings Found</h3>
                        <p className="text-gray-500">There are currently no bookings on the platform.</p>
                    </div>
                )}
            </div>
        </div>
    );
}