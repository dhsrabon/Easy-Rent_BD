"use client";
import { useState } from 'react';
import { FiUser, FiMail, FiPhone, FiMapPin, FiCamera, FiEdit2 } from 'react-icons/fi';

export default function ProfilePage() {
    // Dummy User Data (ব্যাকএন্ড থেকে লগ-ইন করা ইউজারের ডাটা আসবে)
    const [user, setUser] = useState({
        name: "John Doe",
        email: "johndoe@example.com",
        role: "Tenant",
        phone: "+880 1234 567890",
        location: "Dhaka, Bangladesh",
        photo: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=300"
    });

    return (
        <div className="p-4 md:p-8 w-full bg-gray-50 min-h-screen">
            
            {/* Header Section */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">My Profile</h1>
                <p className="text-gray-500">Manage your personal information and preferences.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                
                {/* Left Column: Profile Card */}
                <div className="lg:col-span-1">
                    <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm flex flex-col items-center text-center relative overflow-hidden">
                        
                        {/* Background Design Element */}
                        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-blue-100 to-blue-50"></div>
                        
                        {/* Avatar */}
                        <div className="relative mt-12 mb-4">
                            <div className="w-32 h-32 rounded-full border-4 border-white shadow-lg overflow-hidden bg-white">
                                <img src={user.photo} alt="Profile" className="w-full h-full object-cover" />
                            </div>
                            <button className="absolute bottom-0 right-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center border-2 border-white hover:bg-blue-700 transition-colors shadow-md">
                                <FiCamera size={18} />
                            </button>
                        </div>
                        
                        {/* User Info */}
                        <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
                        <p className="text-gray-500 mb-4">{user.email}</p>
                        
                        {/* Role Badge */}
                        <span className="px-6 py-2 bg-blue-50 text-blue-600 font-bold rounded-full border border-blue-100 tracking-wide uppercase text-sm">
                            {user.role}
                        </span>
                    </div>
                </div>

                {/* Right Column: Update Form */}
                <div className="lg:col-span-2">
                    <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-xl font-bold text-gray-900">Personal Information</h3>
                            <button className="flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-800 transition-colors">
                                <FiEdit2 size={16} /> Edit Profile
                            </button>
                        </div>

                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Name Input */}
                                <div>
                                    <label className="text-sm font-semibold text-gray-600 mb-2 block">Full Name</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                            <FiUser />
                                        </div>
                                        <input 
                                            type="text" 
                                            defaultValue={user.name}
                                            className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-gray-800" 
                                        />
                                    </div>
                                </div>

                                {/* Email Input (Readonly for demo) */}
                                <div>
                                    <label className="text-sm font-semibold text-gray-600 mb-2 block">Email Address</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                            <FiMail />
                                        </div>
                                        <input 
                                            type="email" 
                                            defaultValue={user.email}
                                            disabled
                                            className="w-full pl-11 pr-4 py-3 bg-gray-100 border border-gray-200 rounded-xl outline-none text-gray-500 cursor-not-allowed" 
                                        />
                                    </div>
                                </div>

                                {/* Phone Input */}
                                <div>
                                    <label className="text-sm font-semibold text-gray-600 mb-2 block">Phone Number</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                            <FiPhone />
                                        </div>
                                        <input 
                                            type="text" 
                                            defaultValue={user.phone}
                                            className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-gray-800" 
                                        />
                                    </div>
                                </div>

                                {/* Location Input */}
                                <div>
                                    <label className="text-sm font-semibold text-gray-600 mb-2 block">Location</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                                            <FiMapPin />
                                        </div>
                                        <input 
                                            type="text" 
                                            defaultValue={user.location}
                                            className="w-full pl-11 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-gray-800" 
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="pt-4 border-t border-gray-100">
                                <button className="w-full md:w-auto px-8 py-3.5 bg-gray-900 text-white font-bold rounded-xl hover:bg-black transition-colors">
                                    Save Changes
                                </button>
                            </div>

                        </form>
                    </div>
                </div>

            </div>
        </div>
    );
}