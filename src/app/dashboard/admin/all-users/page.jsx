"use client";
import { useState } from 'react';
import { FiShield, FiUser, FiBriefcase, FiMail, FiCalendar } from 'react-icons/fi';

// Dummy Users Data
const initialUsers = [
    {
        id: "USR-1001",
        name: "Super Admin",
        email: "admin@platform.com",
        role: "Admin",
        image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150",
        joinDate: "01 Jan 2026"
    },
    {
        id: "USR-1002",
        name: "David Owner",
        email: "david@properties.com",
        role: "Owner",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150",
        joinDate: "15 Feb 2026"
    },
    {
        id: "USR-1003",
        name: "Sarah Tenant",
        email: "sarah@example.com",
        role: "Tenant",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150",
        joinDate: "10 Mar 2026"
    },
    {
        id: "USR-1004",
        name: "Mike Johnson",
        email: "mike@example.com",
        role: "Tenant",
        image: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=150",
        joinDate: "20 May 2026"
    }
];

export default function AllUsersPage() {
    const [users, setUsers] = useState(initialUsers);

    // Role Update Handler
    const handleRoleChange = (userId, newRole) => {
        const confirmChange = window.confirm(`Are you sure you want to change this user's role to ${newRole}?`);
        if (confirmChange) {
            // UI Update (ব্যাকএন্ডে PATCH/PUT রিকোয়েস্ট যাবে এখানে)
            const updatedUsers = users.map(user => 
                user.id === userId ? { ...user, role: newRole } : user
            );
            setUsers(updatedUsers);
        }
    };

    // Role Badge Generator
    const renderRoleBadge = (role) => {
        switch (role) {
            case 'Admin':
                return <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold flex items-center gap-1 w-fit"><FiShield /> Admin</span>;
            case 'Owner':
                return <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold flex items-center gap-1 w-fit"><FiBriefcase /> Owner</span>;
            case 'Tenant':
                return <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold flex items-center gap-1 w-fit"><FiUser /> Tenant</span>;
            default:
                return null;
        }
    };

    return (
        <div className="p-4 md:p-8 w-full bg-gray-50 min-h-screen pb-20">
            
            {/* Header Section */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">User Management</h1>
                <p className="text-gray-500">View all registered users and manage their access roles.</p>
            </div>

            {/* Table Section */}
            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm uppercase tracking-wider">
                                <th className="p-6 font-semibold">User Info</th>
                                <th className="p-6 font-semibold">Join Date</th>
                                <th className="p-6 font-semibold">Current Role</th>
                                <th className="p-6 font-semibold text-right">Change Role</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {users.map((user) => (
                                <tr key={user.id} className="hover:bg-gray-50/50 transition-colors">
                                    
                                    {/* User Info (Avatar, Name, Email) */}
                                    <td className="p-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-full overflow-hidden bg-gray-200 shrink-0 border border-gray-100">
                                                <img src={user.image} alt={user.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-900">{user.name}</h3>
                                                <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
                                                    <FiMail className="text-gray-400" /> {user.email}
                                                </p>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Join Date */}
                                    <td className="p-6 text-gray-600 text-sm">
                                        <div className="flex items-center gap-2">
                                            <FiCalendar className="text-gray-400" />
                                            {user.joinDate}
                                        </div>
                                    </td>

                                    {/* Current Role Badge */}
                                    <td className="p-6">
                                        {renderRoleBadge(user.role)}
                                    </td>

                                    {/* Actions (Change Role Dropdown) */}
                                    <td className="p-6 text-right">
                                        <select 
                                            value={user.role}
                                            onChange={(e) => handleRoleChange(user.id, e.target.value)}
                                            className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 text-sm font-semibold text-gray-700 cursor-pointer hover:bg-gray-100 transition-colors"
                                        >
                                            <option value="Tenant">Make Tenant</option>
                                            <option value="Owner">Make Owner</option>
                                            <option value="Admin">Make Admin</option>
                                        </select>
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {users.length === 0 && (
                    <div className="p-12 text-center flex flex-col items-center justify-center">
                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                            <FiUser size={32} className="text-gray-300" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">No Users Found</h3>
                    </div>
                )}
            </div>
        </div>
    );
}