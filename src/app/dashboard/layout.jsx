"use client";
import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { toast } from 'react-hot-toast';

export default function DashboardLayout({ children }) {
    const router = useRouter();
    const pathname = usePathname();
    const [isAuthorized, setIsAuthorized] = useState(false);

    useEffect(() => {
        const token = localStorage.getItem('token');
        const userStr = localStorage.getItem('user');

        // ১. লগিন করা না থাকলে সরাসরি লগিন পেজে পাঠিয়ে দিন
        if (!token || !userStr) {
            router.push('/login');
            return;
        }

        const user = JSON.parse(userStr);
        
        // ২. রোল অনুযায়ী অ্যাক্সেস কন্ট্রোল (সব ছোট হাতের অক্ষরে কনভার্ট করা হলো)
        const role = user.role ? user.role.toLowerCase() : ''; 
        
        // অ্যাডমিন রাউটে কেউ ঢুকলে চেক করা
        if (pathname.startsWith('/dashboard/admin') && role !== 'admin') {
            toast.error('Unauthorized: Only Admins can access this!');
            router.push(`/dashboard/${role}`);
        }
        
        // ওনার রাউটে কেউ ঢুকলে চেক করা
        else if (pathname.startsWith('/dashboard/owner') && role !== 'owner') {
            toast.error('Unauthorized: Only Owners can access this!');
            router.push(`/dashboard/${role}`);
        }

        // টেন্যান্ট রাউটে কেউ ঢুকলে চেক করা
        else if (pathname.startsWith('/dashboard/tenant') && role !== 'tenant') {
            toast.error('Unauthorized: Only Tenants can access this!');
            router.push(`/dashboard/${role}`);
        }

        // সব ঠিক থাকলে অথোরাইজড
        else {
            setIsAuthorized(true);
        }

    }, [router, pathname]);

    if (!isAuthorized) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <p className="text-xl font-bold animate-pulse text-blue-600">Verifying access...</p>
            </div>
        );
    }

    return (
        <div className="flex">
            {/* এখানে আপনার সাইডবার এবং মেইন কন্টেন্ট থাকবে */}
            <main className="flex-1 w-full bg-gray-50 min-h-screen">
                {children}
            </main>
        </div>
    );
}