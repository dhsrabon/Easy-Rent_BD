"use client";
import { useState, useEffect } from 'react';
import { FiUsers, FiHome, FiCheckSquare, FiDollarSign, FiTrash2, FiCheck, FiX, FiClock } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

export default function AdminDashboard() {
    const [isLoading, setIsLoading] = useState(true);
    const [stats, setStats] = useState({ totalUsers: 0, totalProperties: 0, totalBookings: 0, totalRevenue: 0 });
    const [users, setUsers] = useState([]);
    const [properties, setProperties] = useState([]); 

    useEffect(() => {
        fetchAdminData();
    }, []);

    const fetchAdminData = async () => {
        setIsLoading(true);
        const token = localStorage.getItem('token');
        try {
            const [statsRes, usersRes, propsRes] = await Promise.all([
                fetch('http://localhost:5000/api/admin/stats', { headers: { 'Authorization': `Bearer ${token}` } }),
                fetch('http://localhost:5000/api/admin/users', { headers: { 'Authorization': `Bearer ${token}` } }),
                fetch('http://localhost:5000/api/admin/properties', { headers: { 'Authorization': `Bearer ${token}` } }) 
            ]);

            const statsData = await statsRes.json();
            const usersData = await usersRes.json();
            const propsData = await propsRes.json();

            if (statsRes.ok) setStats(statsData);
            if (usersRes.ok) setUsers(usersData);
            if (propsRes.ok) setProperties(propsData);
            
            setIsLoading(false);
        } catch (err) {
            console.error("Admin Fetch Error:", err);
            setIsLoading(false);
        }
    };

    const handleDeleteUser = async (userId, userName, role) => {
        // 🛠️ অ্যাডমিন যেন নিজেকে ডিলিট করতে না পারে তার চেক
        if (role === 'admin') {
            toast.error('You cannot delete an Admin account!');
            return;
        }

        const confirmDelete = window.confirm(`Are you sure you want to delete ${userName}?`);
        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`http://localhost:5000/api/admin/users/${userId}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (res.ok) {
                setUsers(users.filter(user => user._id !== userId));
                setStats(prev => ({ ...prev, totalUsers: prev.totalUsers - 1 }));
                toast.success('User deleted successfully.');
            } else {
                toast.error('Failed to delete user.');
            }
        } catch (error) {
            toast.error('An error occurred while deleting the user.');
        }
    };

    const handlePropertyStatus = async (propertyId, newStatus) => {
        const confirmAction = window.confirm(`Are you sure you want to ${newStatus} this property?`);
        if (!confirmAction) return;

        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`http://localhost:5000/api/admin/properties/${propertyId}/status`, {
                method: 'PUT',
                headers: { 
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}` 
                },
                body: JSON.stringify({ status: newStatus })
            });

            if (res.ok) {
                setProperties(properties.map(prop => 
                    prop._id === propertyId ? { ...prop, status: newStatus } : prop
                ));
                toast.success(`Property status updated to ${newStatus}.`);
            } else {
                toast.error('Failed to update status.');
            }
        } catch (error) {
            toast.error('Network error occurred.');
        }
    };

    if (isLoading) return <div className="flex justify-center items-center h-screen font-bold text-blue-600 animate-pulse">Loading Admin Panel...</div>;

    return (
        <div className="p-6 md:p-10 bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-black text-gray-900">Admin Dashboard</h1>
                <p className="text-gray-500">Manage users, properties, and system statistics.</p>
            </div>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-center">
                    <FiUsers className="text-blue-600 mb-2" size={28} />
                    <p className="text-gray-400 text-sm font-semibold">Total Users</p>
                    <h2 className="text-3xl font-black text-gray-900">{stats?.totalUsers || 0}</h2>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-center">
                    <FiHome className="text-purple-600 mb-2" size={28} />
                    <p className="text-gray-400 text-sm font-semibold">Total Properties</p>
                    <h2 className="text-3xl font-black text-gray-900">{stats?.totalProperties || 0}</h2>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-center">
                    <FiCheckSquare className="text-green-600 mb-2" size={28} />
                    <p className="text-gray-400 text-sm font-semibold">Total Bookings</p>
                    <h2 className="text-3xl font-black text-gray-900">{stats?.totalBookings || 0}</h2>
                </div>
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col justify-center">
                    <FiDollarSign className="text-yellow-500 mb-2" size={28} />
                    <p className="text-gray-400 text-sm font-semibold">Platform Revenue</p>
                    <h2 className="text-3xl font-black text-gray-900">৳ {(stats?.totalRevenue || 0).toLocaleString()}</h2>
                </div>
            </div>

            {/* Manage Properties Table */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm mb-8">
                <h3 className="text-lg font-bold mb-4 text-gray-900">Manage Properties</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-gray-400 text-sm border-b border-gray-100">
                                <th className="pb-3 font-semibold">Title</th>
                                <th className="pb-3 font-semibold">Location</th>
                                <th className="pb-3 font-semibold">Rent</th>
                                <th className="pb-3 font-semibold">Status</th>
                                <th className="pb-3 font-semibold text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {(properties || []).length > 0 ? (
                                (properties || []).map(property => (
                                    <tr key={property._id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                                        <td className="py-4 font-semibold text-gray-800">{property.title}</td>
                                        <td className="py-4 text-gray-500 text-sm">{property.location}</td>
                                        <td className="py-4 font-bold text-gray-900">৳ {property.rent}</td>
                                        <td className="py-4">
                                            <span className={`px-3 py-1.5 rounded-full text-[11px] font-bold flex items-center w-max gap-1 uppercase tracking-wide
                                                ${property.status === 'Approved' ? 'bg-green-100 text-green-700' : 
                                                  property.status === 'Rejected' ? 'bg-red-100 text-red-700' : 
                                                  'bg-orange-100 text-orange-700'}`}
                                            >
                                                {property.status === 'Approved' && <FiCheck />}
                                                {property.status === 'Rejected' && <FiX />}
                                                {(!property.status || property.status === 'Pending') && <FiClock />}
                                                {property.status || 'Pending'}
                                            </span>
                                        </td>
                                        <td className="py-4 text-right">
                                            {(!property.status || property.status === 'Pending') ? (
                                                <div className="flex justify-end gap-2">
                                                    <button 
                                                        onClick={() => handlePropertyStatus(property._id, 'Approved')}
                                                        className="bg-green-100 text-green-700 hover:bg-green-600 hover:text-white p-2 rounded-xl transition"
                                                        title="Approve Property"
                                                    >
                                                        <FiCheck size={18} />
                                                    </button>
                                                    <button 
                                                        onClick={() => handlePropertyStatus(property._id, 'Rejected')}
                                                        className="bg-red-100 text-red-700 hover:bg-red-600 hover:text-white p-2 rounded-xl transition"
                                                        title="Reject Property"
                                                    >
                                                        <FiX size={18} />
                                                    </button>
                                                </div>
                                            ) : (
                                                <span className="text-gray-400 text-sm italic pr-2">Resolved</span>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5" className="py-8 text-center text-gray-400">No properties found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Manage Users Table */}
            <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm">
                <h3 className="text-lg font-bold mb-4 text-gray-900">Manage Users</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-gray-400 text-sm border-b border-gray-100">
                                <th className="pb-3 font-semibold">Name</th>
                                <th className="pb-3 font-semibold">Email</th>
                                <th className="pb-3 font-semibold">Role</th>
                                <th className="pb-3 font-semibold text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {(users || []).length > 0 ? (
                                (users || []).map(user => (
                                    <tr key={user._id} className="border-b border-gray-50 hover:bg-gray-50 transition">
                                        <td className="py-4 font-semibold text-gray-800">{user.name}</td>
                                        <td className="py-4 text-gray-500 text-sm">{user.email}</td>
                                        <td className="py-4">
                                            <span className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide
                                                ${user.role === 'admin' ? 'bg-purple-100 text-purple-700' : 
                                                  user.role === 'owner' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-700'}`}>
                                                {user.role}
                                            </span>
                                        </td>
                                        <td className="py-4 text-right">
                                            {user.role !== 'admin' ? (
                                                <button 
                                                    onClick={() => handleDeleteUser(user._id, user.name, user.role)}
                                                    className="text-red-500 hover:text-white hover:bg-red-500 p-2 rounded-xl transition"
                                                    title="Delete User"
                                                >
                                                    <FiTrash2 size={20} />
                                                </button>
                                            ) : (
                                                <span className="text-gray-300 text-sm italic pr-2">Restricted</span>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="py-8 text-center text-gray-400">No users found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}