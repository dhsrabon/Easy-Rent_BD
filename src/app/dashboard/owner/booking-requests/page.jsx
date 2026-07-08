"use client";
import { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';

export default function BookingRequests() {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    // বুকিং রিকোয়েস্টগুলো ফেচ করা
    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        setLoading(true);
        const token = localStorage.getItem('token');
        try {
            const res = await fetch('http://localhost:5000/api/bookings/owner-bookings', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            setBookings(data);
        } catch (err) {
            console.error("Error fetching bookings:", err);
        } finally {
            setLoading(false);
        }
    };

    // স্ট্যাটাস আপডেট করার ফাংশন
    const handleStatusChange = async (id, newStatus) => {
        if (!id) {
            toast.error('বুকিং আইডি পাওয়া যায়নি!');
            return;
        }

        const token = localStorage.getItem('token');
        try {
            // নিশ্চিত করুন এখানে পোর্ট 5000 ব্যবহার করা হচ্ছে
            const res = await fetch(`http://localhost:5000/api/bookings/${id}`, {
                method: 'PATCH',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}` 
                },
                body: JSON.stringify({ status: newStatus })
            });

            if (res.ok) {
                toast.success(`বুকিংটি ${newStatus} করা হয়েছে!`);
                // UI তে সাথে সাথে আপডেট করার জন্য
                setBookings(prevBookings => 
                    prevBookings.map(b => b._id === id ? {...b, status: newStatus} : b)
                );
            } else {
                toast.error('স্ট্যাটাস আপডেট করতে সার্ভারে সমস্যা হয়েছে।');
            }
        } catch (err) {
            console.error(err);
            toast.error('সার্ভারের সাথে কানেক্ট করা যাচ্ছে না!');
        }
    };

    if (loading) return <div className="p-10 text-center font-bold text-blue-600">Loading requests...</div>;

    return (
        <div className="max-w-6xl mx-auto p-6 md:p-10">
            <h1 className="text-3xl font-black mb-8">Manage Booking Requests</h1>
            
            <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
                {bookings.length > 0 ? (
                    bookings.map((booking) => (
                        <div key={booking._id} className="p-6 border-b border-gray-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:bg-gray-50 transition">
                            <div>
                                <h2 className="font-bold text-xl">{booking.propertyId?.title || "Property"}</h2>
                                <p className="text-gray-600">Tenant: <span className="font-semibold">{booking.tenantId?.name || "Guest"}</span></p>
                                <p className="text-sm">Status: 
                                    <span className={`ml-2 px-3 py-1 rounded-full text-xs font-bold ${
                                        booking.status === 'Approved' ? 'bg-green-100 text-green-700' : 
                                        booking.status === 'Rejected' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'
                                    }`}>
                                        {booking.status}
                                    </span>
                                </p>
                            </div>
                            
                            {/* বাটন সেকশন: স্ট্যাটাস Pending হলেই শুধু বাটন দেখাবে */}
                            {booking.status === 'Pending' ? (
                                <div className="flex gap-3">
                                    <button 
                                        onClick={() => handleStatusChange(booking._id, 'Approved')}
                                        className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-green-700 transition"
                                    >
                                        Approve
                                    </button>
                                    <button 
                                        onClick={() => handleStatusChange(booking._id, 'Rejected')}
                                        className="bg-red-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-red-700 transition"
                                    >
                                        Reject
                                    </button>
                                </div>
                            ) : (
                                <span className="text-gray-400 italic text-sm">No action required</span>
                            )}
                        </div>
                    ))
                ) : (
                    <p className="p-10 text-center text-gray-500">No booking requests found.</p>
                )}
            </div>
        </div>
    );
}