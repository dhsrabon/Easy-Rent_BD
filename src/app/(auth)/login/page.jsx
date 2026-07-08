"use client";
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FiMail, FiLock, FiArrowRight } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { toast } from 'react-hot-toast';

export default function LoginPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [credentials, setCredentials] = useState({ email: '', password: '' });

    // ইনপুট ফিল্ড থেকে ডাটা নেওয়ার ফাংশন
    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    // লগিন সাবমিট করার ফাংশন
    const handleLogin = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // 🛠️ ফিক্স: এখানে পোর্ট 5000 দেওয়া হয়েছে (যেহেতু আপনার ব্যাকএন্ড 5000 পোর্টে চলছে)
            const response = await fetch('http://localhost:5000/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(credentials)
            });

            const data = await response.json();

            if (response.ok) {
                // ১. সফল হলে টোকেন এবং ইউজারের ডাটা লোকাল স্টোরেজে সেভ করা হচ্ছে
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                
                toast.success('Login successful!');
                
                // ২. ইউজারের রোল অনুযায়ী সঠিক ড্যাশবোর্ডে রিডাইরেক্ট করা হচ্ছে
                const role = data.user.role;
                if (role === 'Admin') {
                    router.push('/dashboard/admin');
                } else if (role === 'Owner') {
                    router.push('/dashboard/owner');
                } else {
                    router.push('/dashboard/tenant');
                }
                
            } else {
                // লগিন ফেইল করলে এরর মেসেজ দেখাবে
                toast.error(data.message || 'Login failed! Please check your credentials.');
            }
        } catch (error) {
            console.error("Error:", error);
            toast.error('Something went wrong! Please check if the backend server is running.');
        } finally {
            setIsLoading(false);
        }
    };

    // গুগল লগিন (ডেমো)
    const handleGoogleLogin = () => {
        toast('Google Authentication will be triggered here.', { icon: '🔐' });
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
            <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl w-full max-w-lg border border-gray-100">
                
                {/* Header Text */}
                <div className="text-center mb-8">
                   <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-fuchsia-600 mb-2">
    Welcome Back Easy-RentBD
</h1>
                    <p className="text-gray-500">Log in to manage your properties and bookings.</p>
                </div>

                {/* Login Form */}
                <form onSubmit={handleLogin} className="space-y-5">
                    
                    {/* Email Input */}
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                            <FiMail />
                        </div>
                        <input 
                            type="email" 
                            name="email" 
                            onChange={handleChange} 
                            placeholder="Email Address" 
                            required 
                            className="w-full pl-11 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
                        />
                    </div>

                    {/* Password Input */}
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                            <FiLock />
                        </div>
                        <input 
                            type="password" 
                            name="password" 
                            onChange={handleChange} 
                            placeholder="Password" 
                            required 
                            className="w-full pl-11 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
                        />
                    </div>

                    {/* Submit Button */}
                    <button 
                        disabled={isLoading} 
                        className="w-full py-4 bg-purple-800 text-white font-bold rounded-xl hover:bg-purple-900 transition-colors flex items-center justify-center gap-2 disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                        {isLoading ? "Logging in..." : <>Log In <FiArrowRight /></>}
                    </button>
                </form>

                {/* Social Login Divider */}
                <div className="mt-6">
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-200"></div>
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-2 bg-white text-gray-500">Or log in with</span>
                        </div>
                    </div>
                    
                    <button 
                        onClick={handleGoogleLogin} 
                        className="mt-6 w-full py-4 bg-white border border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
                    >
                        <FcGoogle size={24} /> Google
                    </button>
                </div>

                {/* Register Link */}
                <p className="mt-8 text-center text-gray-600 text-sm">
                    Don't have an account? <Link href="/register" className="text-blue-600 font-bold hover:underline">Sign up</Link>
                </p>
                
            </div>
        </div>
    );
}