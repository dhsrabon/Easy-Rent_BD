"use client";
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCheck, FiX, FiTrash2, FiEdit, FiClock, FiCheckCircle, FiXCircle, FiHome, FiMessageSquare } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

// Dummy Properties Data
const initialProperties = [
    {
        id: "PROP-01",
        title: "Luxury Modern Apartment",
        ownerName: "David Owner",
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=150",
        rent: 18000,
        status: "Pending"
    },
    {
        id: "PROP-02",
        title: "Cozy Downtown Studio",
        ownerName: "Alice Smith",
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=150",
        rent: 12000,
        status: "Pending"
    },
    {
        id: "PROP-03",
        title: "Riverside Villa",
        ownerName: "David Owner",
        image: "https://images.unsplash.com/photo-1484154218962-a197022b5958?auto=format&fit=crop&q=80&w=150",
        rent: 25000,
        status: "Approved"
    }
];

export default function AdminPropertiesPage() {
    const [properties, setProperties] = useState(initialProperties);
    
    // States for Rejection Modal
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [selectedPropertyId, setSelectedPropertyId] = useState(null);
    const [rejectionFeedback, setRejectionFeedback] = useState("");

    // Approve Handler
    const handleApprove = (id) => {
        const confirmAction = window.confirm("Are you sure you want to approve this property?");
        if (confirmAction) {
            setProperties(properties.map(prop => prop.id === id ? { ...prop, status: 'Approved' } : prop));
        }
    };

    // Open Reject Modal
    const openRejectModal = (id) => {
        setSelectedPropertyId(id);
        setIsRejectModalOpen(true);
    };

    // Submit Rejection Feedback
    const handleRejectSubmit = () => {
        if (!rejectionFeedback.trim()) {
            toast.error('Please provide a rejection feedback.');
            return;
        }
        
        setProperties(properties.map(prop => 
            prop.id === selectedPropertyId ? { ...prop, status: 'Rejected', feedback: rejectionFeedback } : prop
        ));
        toast.success('Property rejected successfully.');
        
        // Reset Modal
        setIsRejectModalOpen(false);
        setRejectionFeedback("");
        setSelectedPropertyId(null);
    };

    // Delete Handler
    const handleDelete = (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this property completely?");
        if (confirmDelete) {
            setProperties(properties.filter(prop => prop.id !== id));
        }
    };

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
        <div className="p-4 md:p-8 w-full bg-gray-50 min-h-screen pb-20 relative">
            
            {/* Header Section */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Property Management</h1>
                <p className="text-gray-500">Approve, reject, or delete properties listed by owners.</p>
            </div>

            {/* Table Section */}
            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm uppercase tracking-wider">
                                <th className="p-6 font-semibold">Property Info</th>
                                <th className="p-6 font-semibold">Owner</th>
                                <th className="p-6 font-semibold">Rent</th>
                                <th className="p-6 font-semibold">Status</th>
                                <th className="p-6 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {properties.map((prop) => (
                                <tr key={prop.id} className="hover:bg-gray-50/50 transition-colors">
                                    
                                    {/* Property Info */}
                                    <td className="p-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-16 h-12 rounded-xl overflow-hidden bg-gray-200 shrink-0">
                                                <img src={prop.image} alt={prop.title} className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-900 text-sm">{prop.title}</h3>
                                                <p className="text-xs text-gray-500">ID: {prop.id}</p>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Owner Name */}
                                    <td className="p-6 text-gray-700 font-medium text-sm">
                                        {prop.ownerName}
                                    </td>

                                    {/* Rent */}
                                    <td className="p-6 font-bold text-blue-600">
                                        ৳ {prop.rent}
                                    </td>

                                    {/* Status Badge */}
                                    <td className="p-6">
                                        {renderStatus(prop.status)}
                                    </td>

                                    {/* Actions */}
                                    <td className="p-6 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            
                                            {/* Approve & Reject Buttons (Only if Pending) */}
                                            {prop.status === 'Pending' && (
                                                <>
                                                    <button 
                                                        onClick={() => handleApprove(prop.id)}
                                                        className="p-2 bg-green-50 text-green-600 hover:bg-green-600 hover:text-white rounded-xl transition-colors font-medium tooltip"
                                                        title="Approve"
                                                    >
                                                        <FiCheck size={18} />
                                                    </button>
                                                    <button 
                                                        onClick={() => openRejectModal(prop.id)}
                                                        className="p-2 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white rounded-xl transition-colors font-medium tooltip"
                                                        title="Reject"
                                                    >
                                                        <FiX size={18} />
                                                    </button>
                                                </>
                                            )}

                                            {/* Update & Delete Buttons (Always visible to Admin) */}
                                            <button className="p-2 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-xl transition-colors font-medium tooltip" title="Update">
                                                <FiEdit size={18} />
                                            </button>
                                            <button 
                                                onClick={() => handleDelete(prop.id)}
                                                className="p-2 bg-gray-100 text-gray-600 hover:bg-gray-800 hover:text-white rounded-xl transition-colors font-medium tooltip"
                                                title="Delete"
                                            >
                                                <FiTrash2 size={18} />
                                            </button>

                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ================= REJECTION FEEDBACK MODAL ================= */}
            <AnimatePresence>
                {isRejectModalOpen && (
                    <>
                        <motion.div 
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }} 
                            exit={{ opacity: 0 }}
                            onClick={() => setIsRejectModalOpen(false)}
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
                                    onClick={() => setIsRejectModalOpen(false)} 
                                    className="absolute top-6 right-6 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-all text-gray-600"
                                >
                                    <FiX size={20} />
                                </button>
                                
                                <div className="mb-6 flex items-center gap-3 text-gray-900">
                                    <div className="p-3 bg-red-100 text-red-600 rounded-2xl">
                                        <FiMessageSquare size={24} />
                                    </div>
                                    <h2 className="text-2xl font-bold">Reject Property</h2>
                                </div>
                                
                                <div className="space-y-4">
                                    <p className="text-gray-500 text-sm">Please provide a reason for rejecting this property. The owner will see this feedback.</p>
                                    <textarea 
                                        value={rejectionFeedback}
                                        onChange={(e) => setRejectionFeedback(e.target.value)}
                                        placeholder="Type your feedback here..." 
                                        className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl outline-none h-32 focus:ring-2 focus:ring-red-500 text-gray-800"
                                    ></textarea>
                                    
                                    <button 
                                        onClick={handleRejectSubmit}
                                        className="w-full py-4 bg-red-600 text-white rounded-xl font-bold hover:bg-red-700 transition-colors flex justify-center items-center gap-2"
                                    >
                                        <FiXCircle /> Submit Rejection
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