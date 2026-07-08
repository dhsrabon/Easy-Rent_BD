"use client";
import { motion } from 'framer-motion';
import { FiSearch, FiMapPin, FiHome, FiDollarSign, FiGift } from 'react-icons/fi'; // 🛠️ FiGift ইমপোর্ট করা হয়েছে

const Banner = () => {
    return (
        <div className="relative w-full h-[85vh] min-h-[600px] flex items-center justify-center overflow-hidden">
            
            {/* Animated Background Image */}
            <motion.div
                className="absolute inset-0"
                initial={{ scale: 1 }}
                animate={{ scale: 1.1 }}
                transition={{ duration: 20, repeat: Infinity, repeatType: 'reverse', ease: "linear" }}
            >
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075&auto=format&fit=crop')" }}
                ></div>
                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-gray-900/90"></div>
            </motion.div>

            {/* Banner Content & Text Animation */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 flex flex-col items-center mt-12 md:mt-0">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-center text-white"
                >
                    <motion.span
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: 0.3, duration: 0.5 }}
    className="inline-block py-1.5 px-5 rounded-full bg-gradient-to-r from-blue-600/40 via-purple-600/40 to-fuchsia-600/40 border border-purple-300/40 backdrop-blur-md mb-6 text-sm font-bold tracking-widest uppercase text-white shadow-[0_8px_20px_rgba(168,85,247,0.3)] hover:shadow-[0_8px_25px_rgba(168,85,247,0.5)] transition-shadow duration-300"
>
    Welcome to Easy-RentBD
</motion.span>
                    <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight drop-shadow-xl">
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400">Find Your</span> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-300">Dream Home</span>
</h1>
                    <p className="text-lg md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto font-light drop-shadow-md">
                        Discover comfortable apartments, luxury houses, and cozy rooms tailored perfectly to your lifestyle.
                    </p>
                </motion.div>

                {/* 🌟 Animated Discount/Offer Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.5 }}
                    className="mb-10 cursor-pointer"
                >
                    <motion.div 
                        animate={{ 
                            boxShadow: ["0px 0px 0px 0px rgba(245,158,11,0.6)", "0px 0px 20px 10px rgba(245,158,11,0)", "0px 0px 0px 0px rgba(245,158,11,0)"],
                            scale: [1, 1.02, 1]
                        }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="inline-flex items-center gap-3 bg-gradient-to-r from-red-500 to-purple-600/90 backdrop-blur-md border border-amber-300/50 text-white px-8 py-3 rounded-full shadow-2xl hover:from-amber-400 hover:to-orange-500 transition-colors"
                    >
                        <FiGift className="animate-bounce" size={22} />
                        <span className="font-bold text-sm md:text-base tracking-wide">
                            Special Offer: Get 20% OFF on your first month's rent! 🔥
                        </span>
                    </motion.div>
                </motion.div>

                {/* Glassmorphism Search Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.8, ease: "easeOut" }}
                    className="w-full max-w-6xl bg-white/10 backdrop-blur-xl border border-white/20 p-4 md:p-5 rounded-[2rem] shadow-2xl"
                >
                    <div className="flex flex-col md:flex-row gap-4">
                        
                        <div className="flex-1 relative group">
                            <FiMapPin className="absolute left-5 top-1/2 -translate-y-1/2 text-blue-600/70 group-focus-within:text-blue-600 transition-colors" size={22} />
                            <input type="text" placeholder="Search Location..." className="w-full pl-14 pr-4 py-4 rounded-2xl bg-white/95 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 font-medium placeholder-gray-500 transition-all shadow-sm" />
                        </div>

                        <div className="flex-1 relative group">
                            <FiHome className="absolute left-5 top-1/2 -translate-y-1/2 text-blue-600/70 group-focus-within:text-blue-600 transition-colors" size={22} />
                            <select className="w-full pl-14 pr-4 py-4 rounded-2xl bg-white/95 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 font-medium appearance-none cursor-pointer transition-all shadow-sm">
                                <option value="">Property Type</option>
                                <option value="apartment">Apartment</option>
                                <option value="house">House</option>
                                <option value="villa">Villa</option>
                            </select>
                        </div>

                        <div className="flex-1 flex gap-4">
                            <div className="w-1/2 relative group">
                                <FiDollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-600/70 group-focus-within:text-blue-600 transition-colors" size={20} />
                                <input type="number" placeholder="Min Price" className="w-full pl-10 pr-3 py-4 rounded-2xl bg-white/95 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 font-medium placeholder-gray-500 transition-all shadow-sm" />
                            </div>
                            <div className="w-1/2 relative group">
                                <FiDollarSign className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-600/70 group-focus-within:text-blue-600 transition-colors" size={20} />
                                <input type="number" placeholder="Max Price" className="w-full pl-10 pr-3 py-4 rounded-2xl bg-white/95 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800 font-medium placeholder-gray-500 transition-all shadow-sm" />
                            </div>
                        </div>

                        <button className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-4 px-10 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-blue-500/30 transform hover:-translate-y-1">
                            <FiSearch size={22} />
                            <span className="text-lg">Search</span>
                        </button>
                        
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Banner;