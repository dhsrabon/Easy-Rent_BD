"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiEdit, FiTrash2, FiEye, FiX, FiCheckCircle, FiClock, FiXCircle, FiMapPin } from 'react-icons/fi';
import Link from 'next/link';
import { toast } from 'react-hot-toast';
import { apiUrl } from '@/lib/utils';

export default function MyPropertiesPage() {
    const [properties, setProperties] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedFeedback, setSelectedFeedback] = useState(null);

    // 🛠️ ডাইনামিক ডেটা ফেচ করার লজিক
    useEffect(() => {
        const fetchMyProperties = async () => {
            const token = localStorage.getItem('token');
            try {
                const res = await fetch(apiUrl('/api/properties/my-properties'), {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await res.json();
                
                if (res.ok) {
                    setProperties(Array.isArray(data) ? data : data.properties || []);
                }
            } catch (error) {
                console.error("Error fetching properties:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchMyProperties();
    }, []);

    // 🛠️ রিয়েল ডিলিট লজিক (API কল সহ)
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this property?");
        if (!confirmDelete) return;

        const token = localStorage.getItem('token');
        try {
            const res = await fetch(apiUrl(`/api/properties/my-properties/${id}`), {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (res.ok) {
                // ডাটাবেস থেকে ডিলিট হওয়ার পর UI থেকেও মুছে যাবে
                setProperties(properties.filter(prop => prop._id !== id));
                toast.success('Property deleted successfully!');
            } else {
                toast.error('Failed to delete property.');
            }
        } catch (error) {
            console.error("Delete Error:", error);
            toast.error('An error occurred while deleting.');
        }
    };

    // Status Badge & Feedback Icon Generator
    const renderStatus = (status, feedback) => {
        switch (status) {
            case 'Approved':
                return <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold flex items-center gap-1 w-fit"><FiCheckCircle /> Approved</span>;
            case 'Pending':
                return <span className="px-3 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold flex items-center gap-1 w-fit"><FiClock /> Pending</span>;
            case 'Rejected':
                return (
                    <div className="flex items-center gap-2">
                        <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-bold flex items-center gap-1 w-fit">
                            <FiXCircle /> Rejected
                        </span>
                        {/* Challenge Requirement: View Rejection Feedback */}
                        <button 
                            onClick={() => setSelectedFeedback(feedback || "No specific feedback provided by Admin.")}
                            className="p-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full transition-colors tooltip"
                            title="View Feedback"
                        >
                            <FiEye size={16} />
                        </button>
                    </div>
                );
            default:
                return <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-bold flex items-center gap-1 w-fit"><FiClock /> {status || 'Pending'}</span>;
        }
    };

    if (isLoading) {
        return <div className="flex justify-center items-center min-h-screen font-bold text-blue-600 animate-pulse bg-gray-50">Loading properties...</div>;
    }

    return (
        <div className="p-4 md:p-8 w-full bg-gray-50 min-h-screen relative pb-20">
            
            {/* Header Section */}
            <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">My Properties</h1>
                    <p className="text-gray-500">Manage your listed properties and view their approval status.</p>
                </div>
            </div>

            {/* Table Section */}
            <div className="bg-white rounded-4xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm uppercase tracking-wider">
                                <th className="p-6 font-semibold">Property Details</th>
                                <th className="p-6 font-semibold">Location</th>
                                <th className="p-6 font-semibold">Rent (Monthly)</th>
                                <th className="p-6 font-semibold">Status</th>
                                <th className="p-6 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {properties.length > 0 ? properties.map((prop) => (
                                <tr key={prop._id} className="hover:bg-gray-50/50 transition-colors">
                                    
                                    {/* Property Image & Title */}
                                    <td className="p-6 flex items-center gap-4">
                                        <div className="w-16 h-12 rounded-xl overflow-hidden bg-gray-200 shrink-0 border border-gray-100">
                                            <img src={prop.image || "https://via.placeholder.com/150"} alt={prop.title} className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-gray-900">{prop.title}</h3>
                                            <p className="text-xs text-gray-500 uppercase">ID: PROP-{prop._id.slice(-4)}</p>
                                        </div>
                                    </td>

                                    {/* Location */}
                                    <td className="p-6 text-gray-600 text-sm">
                                        <div className="flex items-center gap-2">
                                            <FiMapPin className="text-gray-400" />
                                            {prop.location}
                                        </div>
                                    </td>

                                    {/* Rent */}
                                    <td className="p-6 font-bold text-gray-900">
                                        ৳ {prop.rent?.toLocaleString() || 0}
                                    </td>

                                    {/* Status & Feedback Icon */}
                                    <td className="p-6">
                                        {renderStatus(prop.status, prop.feedback)}
                                    </td>

                                    {/* Actions (Update & Delete) */}
                                    <td className="p-6 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <Link href={`/dashboard/owner/edit-property/${prop._id}`} className="p-2.5 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-xl transition-colors font-medium tooltip" title="Edit Property">
                                                <FiEdit size={18} />
                                            </Link>
                                            <button 
                                                onClick={() => handleDelete(prop._id)}
                                                className="p-2.5 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white rounded-xl transition-colors font-medium tooltip"
                                                title="Delete Property"
                                            >
                                                <FiTrash2 size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="5" className="p-12 text-center text-gray-500 font-medium">
                                        You have not listed any properties yet.
                                        <div className="mt-4">
                                            <Link href="/dashboard/owner/add-property" className="text-blue-600 hover:underline font-bold">
                                                + Add New Property
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ================= REJECTION FEEDBACK MODAL ================= */}
            <AnimatePresence>
                {selectedFeedback && (
                    <>
                        <motion.div 
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }} 
                            exit={{ opacity: 0 }}
                            onClick={() => setSelectedFeedback(null)}
                            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
                        />
                        <motion.div 
                            initial={{ scale: 0.9, opacity: 0, y: "-50%", x: "-50%" }} 
                            animate={{ scale: 1, opacity: 1, y: "-50%", x: "-50%" }} 
                            exit={{ scale: 0.9, opacity: 0, y: "-50%", x: "-50%" }}
                            className="fixed top-1/2 left-1/2 w-full max-w-md z-50 p-4"
                        >
                            <div className="bg-white p-8 rounded-3xl shadow-2xl relative">
                                <button 
                                    onClick={() => setSelectedFeedback(null)} 
                                    className="absolute top-6 right-6 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-all text-gray-600"
                                >
                                    <FiX size={20} />
                                </button>
                                <div className="mb-4 flex items-center gap-3 text-red-600">
                                    <div className="p-3 bg-red-100 rounded-2xl">
                                        <FiXCircle size={28} />
                                    </div>
                                    <h2 className="text-xl font-bold text-gray-900">Rejection Feedback</h2>
                                </div>
                                <div className="p-4 bg-gray-50 border border-gray-100 rounded-2xl text-gray-700 leading-relaxed text-sm">
                                    {selectedFeedback}
                                </div>
                                <div className="mt-6">
                                    <button 
                                        onClick={() => setSelectedFeedback(null)} 
                                        className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-black transition-colors"
                                    >
                                        Close
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>

        </div>
    );
}