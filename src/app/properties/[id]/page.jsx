"use client";
import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMapPin, FiX, FiCheck, FiCalendar, FiMessageSquare } from 'react-icons/fi';
import { FaBath, FaBed } from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { apiUrl } from '@/lib/utils';

// 🛠️ CustomerReviews কম্পোনেন্ট ইমপোর্ট করা হলো
// (আপনার ফোল্ডার স্ট্রাকচার অনুযায়ী পাথটি যদি ভিন্ন হয়, তবে ঠিক করে নিবেন)
import CustomerReviews from '@/components/home/CustomerReviews';

export default function SinglePropertyPage() {
    const { id } = useParams();
    const [property, setProperty] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [moveInDate, setMoveInDate] = useState("");
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const fetchProperty = async () => {
            try {
                const res = await fetch(apiUrl(`/api/properties/${id}`));
                const data = await res.json();
                if (res.ok) setProperty(data);
            } catch (err) { console.error("Error:", err); }
        };
        fetchProperty();
    }, [id]);

    const handleConfirmBooking = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        const token = localStorage.getItem('token');
        
        try {
            const res = await fetch(apiUrl('/api/bookings'), {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ propertyId: id, moveInDate, message })
            });

            if (res.ok) {
                toast.success('Booking request sent successfully!');
                setIsModalOpen(false);
            } else {
                toast.error('Failed to book.');
            }
        } catch (err) { toast.error('Error connecting to server!'); }
        finally { setIsSubmitting(false); }
    };

    if (!property) return <div className="text-center py-20 font-bold">Loading...</div>;

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsModalOpen(false)} className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
                        <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="bg-white p-8 rounded-3xl w-full max-w-lg relative z-10 shadow-2xl">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-black">Book {property.title}</h2>
                                <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-100 rounded-full"><FiX size={24}/></button>
                            </div>
                            <form onSubmit={handleConfirmBooking} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-bold mb-2">Move-in Date</label>
                                    <input type="date" required value={moveInDate} onChange={(e) => setMoveInDate(e.target.value)} className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-black outline-none" />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2">Message</label>
                                    <textarea value={message} onChange={(e) => setMessage(e.target.value)} className="w-full p-4 bg-gray-50 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-black outline-none h-32" placeholder="Tell the owner about yourself..." />
                                </div>
                                <button disabled={isSubmitting} className="w-full bg-black text-white py-4 rounded-2xl font-bold text-lg hover:bg-gray-800 transition">
                                    {isSubmitting ? "Processing..." : "Confirm Booking"}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <div className="max-w-6xl mx-auto px-4 pt-10">
                <div className="bg-white p-6 md:p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
                    <img src={property.image} className="w-full h-125 object-cover rounded-4xl mb-8" alt={property.title} />
                    
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                        <div>
                            <h1 className="text-4xl md:text-5xl font-black mb-2">{property.title}</h1>
                            <p className="flex items-center gap-2 text-gray-500 text-lg"><FiMapPin className="text-blue-600"/> {property.location}</p>
                        </div>
                        <div className="text-3xl font-black text-blue-600">৳ {property.rent?.toLocaleString()} <span className="text-base text-gray-400 font-normal">/ month</span></div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                        <div className="bg-gray-50 p-4 rounded-2xl flex items-center gap-3"><FaBed className="text-blue-600"/> {property.bedrooms} Beds</div>
                        <div className="bg-gray-50 p-4 rounded-2xl flex items-center gap-3"><FaBath className="text-blue-600"/> {property.bathrooms} Baths</div>
                        <div className="bg-gray-50 p-4 rounded-2xl flex items-center gap-3 font-bold">Size: {property.size} sqft</div>
                    </div>

                    <p className="text-gray-600 text-lg leading-relaxed mb-8">{property.description}</p>
                    
                    <button onClick={() => setIsModalOpen(true)} className="w-full md:w-auto bg-black text-white px-12 py-5 rounded-2xl font-bold text-lg hover:shadow-xl transition-all">
                        Book Now
                    </button>
                </div>

                {/* 🛠️ Customer Reviews Section */}
                <div className="mt-4">
                    <CustomerReviews propertyId={id} />
                </div>
            </div>
        </div>
    );
}