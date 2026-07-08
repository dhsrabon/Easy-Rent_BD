"use client";
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FiHome, FiUser, FiSettings, FiLogOut, FiMenu, FiX, FiLayers, FiList, FiPlus } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(true);
    const pathname = usePathname();

    // মেনু লিঙ্কগুলো (পরবর্তীতে 'useRole' হুক দিয়ে ডাইনামিক করা যাবে)
    const navLinks = [
        { name: 'Dashboard', path: '/dashboard', icon: FiHome },
        { name: 'My Properties', path: '/dashboard/owner/my-properties', icon: FiList },
        { name: 'Add Property', path: '/dashboard/owner/add-property', icon: FiPlus },
        { name: 'Profile', path: '/dashboard/profile', icon: FiUser },
    ];

    return (
        <motion.div 
            animate={{ width: isOpen ? 260 : 80 }}
            className="h-screen bg-gray-900 text-white p-4 sticky top-0 flex flex-col shadow-2xl"
        >
            {/* Logo/Toggle */}
            <div className="flex items-center justify-between mb-10 px-2">
                {isOpen && <h2 className="text-xl font-bold text-blue-400">PropertyRent</h2>}
                <button onClick={() => setIsOpen(!isOpen)} className="p-2 hover:bg-gray-800 rounded-lg">
                    {isOpen ? <FiX /> : <FiMenu />}
                </button>
            </div>

            {/* Navigation */}
            <div className="flex flex-col gap-2 flex-grow">
                {navLinks.map((link) => (
                    <Link 
                        key={link.path}
                        href={link.path}
                        className={`flex items-center gap-4 p-3 rounded-xl transition-all ${pathname === link.path ? 'bg-blue-600 text-white' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
                    >
                        <link.icon size={20} />
                        {isOpen && <span>{link.name}</span>}
                    </Link>
                ))}
            </div>

            {/* Logout */}
            <button className="flex items-center gap-4 p-3 text-red-400 hover:bg-gray-800 rounded-xl transition-all">
                <FiLogOut size={20} />
                {isOpen && <span>Logout</span>}
            </button>
        </motion.div>
    );
};

export default Sidebar;