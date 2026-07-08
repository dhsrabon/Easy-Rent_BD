"use client";
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FiUser, FiMail, FiLock, FiImage, FiArrowRight, FiCheckCircle } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { toast } from 'react-hot-toast';

export default function RegisterPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    
    // formData তে role যুক্ত করা হলো এবং ডিফল্ট 'Tenant' রাখা হলো
    const [formData, setFormData] = useState({
        name: '', email: '', password: '', photo: '', role: 'Tenant'
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // 🛠️ ফিক্স: এখানে পোর্ট 5000 দেওয়া হয়েছে
            const response = await fetch('http://localhost:5000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData) 
            });

            const data = await response.json();

            if (response.ok) {
                toast.success('Registration successful! Please login.');
                router.push('/login');
            } else {
                toast.error(data.message || 'Registration failed!');
            }
        } catch (error) {
            console.error("Error:", error);
            toast.error('Something went wrong! Please check if the backend server is running.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleLogin = () => {
        toast('Google Authentication will be triggered here.', { icon: '🔐' });
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#f0f4ff] via-white to-[#eef2ff] flex items-center justify-center p-4 relative overflow-hidden">
            
            {/* 🌟 Decorative Background Glowing Orbs */}
            <div className="absolute top-[-15%] left-[-10%] w-96 h-96 bg-blue-400/20 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute bottom-[-15%] right-[-10%] w-[30rem] h-[30rem] bg-indigo-400/20 rounded-full blur-[100px] pointer-events-none"></div>

            {/* 🌟 Main Glassmorphism Card */}
            <div className="bg-white/70 backdrop-blur-2xl p-8 md:p-12 rounded-[2.5rem] shadow-[0_20px_50px_rgb(0,0,0,0.05)] w-full max-w-xl border border-white/60 relative z-10 my-12">
                
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center p-3 bg-blue-50 rounded-2xl mb-4 shadow-sm text-blue-600">
                        <FiCheckCircle size={28} />
                    </div>
                    <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-3 tracking-tight">
                        Join <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Easy-RentBD</span>
                    </h1>
                    <p className="text-gray-500 font-medium text-sm md:text-base px-4">
                        Create an account to start finding or listing your dream properties effortlessly.
                    </p>
                </div>

                <form onSubmit={handleRegister} className="space-y-5">
                    
                    {/* Name */}
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-blue-500/60 group-focus-within:text-blue-600 transition-colors">
                            <FiUser size={20} />
                        </div>
                        <input type="text" name="name" onChange={handleChange} placeholder="Full Name" required 
                            className="w-full pl-12 pr-4 py-4 bg-white/60 border border-gray-200 rounded-2xl outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-gray-700 placeholder-gray-400" 
                        />
                    </div>

                    {/* Email */}
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-blue-500/60 group-focus-within:text-blue-600 transition-colors">
                            <FiMail size={20} />
                        </div>
                        <input type="email" name="email" onChange={handleChange} placeholder="Email Address" required 
                            className="w-full pl-12 pr-4 py-4 bg-white/60 border border-gray-200 rounded-2xl outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-gray-700 placeholder-gray-400" 
                        />
                    </div>

                    {/* 🌟 Custom Role Selection */}
                    <div className="relative group">
                        <select 
                            name="role" 
                            onChange={handleChange} 
                            value={formData.role} 
                            className="w-full px-5 py-4 bg-white/60 border border-gray-200 rounded-2xl outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10 transition-all text-gray-700 font-bold appearance-none cursor-pointer shadow-sm"
                        >
                            <option value="Tenant">🏡 Sign up as a Tenant (ভাড়াটিয়া)</option>
                            <option value="Owner">🔑 Sign up as an Owner (বাড়ির মালিক)</option>
                        </select>
                        <div className="absolute inset-y-0 right-5 flex items-center pointer-events-none text-blue-500">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                    </div>

                    {/* Photo URL */}
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-blue-500/60 group-focus-within:text-blue-600 transition-colors">
                            <FiImage size={20} />
                        </div>
                        <input type="url" name="photo" onChange={handleChange} placeholder="Profile Photo URL (Optional)" 
                            className="w-full pl-12 pr-4 py-4 bg-white/60 border border-gray-200 rounded-2xl outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-gray-700 placeholder-gray-400" 
                        />
                    </div>

                    {/* Password */}
                    <div className="relative group">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-blue-500/60 group-focus-within:text-blue-600 transition-colors">
                            <FiLock size={20} />
                        </div>
                        <input type="password" name="password" onChange={handleChange} placeholder="Password" required 
                            className="w-full pl-12 pr-4 py-4 bg-white/60 border border-gray-200 rounded-2xl outline-none focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10 transition-all font-medium text-gray-700 placeholder-gray-400" 
                        />
                    </div>

                    {/* 🌟 Gradient Submit Button */}
                    <button disabled={isLoading} className="w-full py-4 mt-2 bg-gradient-to-r from-purple-700 to-indigo-600 text-white font-bold rounded-2xl hover:shadow-lg hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all duration-300 flex items-center justify-center gap-2 text-lg">
                        {isLoading ? "Creating Account..." : <>Sign Up Now <FiArrowRight size={20} /></>}
                    </button>
                </form>

                <div className="mt-8">
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200"></div></div>
                        <div className="relative flex justify-center text-sm"><span className="px-4 bg-white text-gray-400 font-bold uppercase tracking-widest text-[10px]">Or continue with</span></div>
                    </div>
                    
                    {/* Google Login Button */}
                    <button onClick={handleGoogleLogin} className="mt-6 w-full py-4 bg-white border border-gray-200 text-gray-700 font-bold rounded-2xl hover:bg-gray-50 hover:shadow-sm hover:border-gray-300 transition-all flex items-center justify-center gap-3">
                        <FcGoogle size={24} /> <span className="text-base">Sign up with Google</span>
                    </button>
                </div>

                <p className="mt-8 text-center text-gray-500 font-medium">
                    Already have an account? <Link href="/login" className="text-blue-600 font-black hover:text-indigo-600 hover:underline transition-colors">Log in</Link>
                </p>
            </div>
        </div>
    );
}