"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { FiHome, FiGrid, FiUser, FiLogOut, FiLogIn, FiUserPlus } from 'react-icons/fi';

export default function Navbar() {
    const [user, setUser] = useState(null);
    const router = useRouter();
    const pathname = usePathname(); 

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        } else {
            setUser(null);
        }
    }, [pathname]); 

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
        router.push('/login');
    };

    return (
        <nav className="bg-[#f3f4f6] py-0.5 px-3 md:px-4 flex justify-between items-center sticky top-0 z-50 w-full shadow-sm relative">
            
            {/* 🌟 Left Section: Logo (flex-1 দেওয়ার কারণে এটি সমান জায়গা নিবে) */}
            <div className="flex-1 flex justify-start">
                <Link href="/" className="flex flex-col items-center justify-center hover:scale-105 transition-transform duration-300 origin-left w-fit">
                    <img 
                        src="/nav-logo.png" 
                        alt="Easy-RentBD Logo" 
                        className="h-10 md:h-11 w-auto object-contain" 
                    />
                    <span className="text-[12px] md:text-[14px] font-black text-[#9333EA] tracking-tight mt-0.5 leading-none">
                        Easy-RentBD
                    </span>
                </Link>
            </div>

            {/* 🌟 Middle Section: Links (এখন একদম স্ক্রিনের ঠিক মাঝখানে থাকবে) */}
            <div className="hidden md:flex items-center justify-center gap-1 bg-white p-0.5 rounded-full shadow-sm shrink-0">
                <Link href="/" 
                    className={`flex items-center gap-2 px-4 py-1.5 rounded-full font-semibold transition-all duration-300 ${pathname === '/' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600 hover:bg-gray-50'}`}>
                    <FiHome size={16} /> Home
                </Link>
                <Link href="/properties" 
                    className={`flex items-center gap-2 px-4 py-1.5 rounded-full font-semibold transition-all duration-300 ${pathname === '/properties' ? 'text-blue-600' : 'text-gray-500 hover:text-blue-600 hover:bg-gray-50'}`}>
                    <FiGrid size={16} /> All Properties
                </Link>
            </div>

            {/* 🌟 Right Section: Auth Buttons (flex-1 দেওয়ার কারণে এটিও সমান জায়গা নিবে) */}
            <div className="flex-1 flex justify-end items-center gap-2">
                {user ? (
                    <>
                        <Link 
                            href={`/dashboard/${user.role.toLowerCase()}`} 
                            className="flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full font-semibold hover:bg-blue-100 transition-all duration-300"
                        >
                            <FiUser size={16} /> Dashboard
                        </Link>
                        <button 
                            onClick={handleLogout} 
                            className="flex items-center gap-2 bg-red-50 text-red-600 px-4 py-1.5 rounded-full font-semibold hover:bg-red-100 transition-all duration-300"
                        >
                            <FiLogOut size={16} /> Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link href="/login" 
                            className="flex items-center gap-2 text-gray-700 font-semibold bg-white px-4 py-1.5 rounded-full hover:bg-gray-50 shadow-sm transition-all duration-300">
                            <FiLogIn size={16} /> Login
                        </Link>
                        <Link href="/register" 
                            className="flex items-center gap-2 bg-purple-600 text-white px-4 py-1.5 rounded-full font-semibold hover:bg-purple-700 transition-all duration-300 shadow-md shadow-purple-200">
                            <FiUserPlus size={16} /> Register
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
}