"use client";
import { motion } from 'framer-motion';
import { FiHome, FiUsers, FiMap, FiAward } from 'react-icons/fi';

const stats = [
    { 
        id: 1, 
        icon: <FiHome size={28} className="text-cyan-400" />, 
        count: "5,000+", 
        label: "Properties Listed",
        gradient: "from-cyan-400 to-blue-500",
        delay: 0.1
    },
    { 
        id: 2, 
        icon: <FiUsers size={28} className="text-purple-400" />, 
        count: "10k+", 
        label: "Happy Tenants",
        gradient: "from-purple-400 to-pink-500",
        delay: 0.3
    },
    { 
        id: 3, 
        icon: <FiMap size={28} className="text-emerald-400" />, 
        count: "50+", 
        label: "Cities Covered",
        gradient: "from-emerald-400 to-teal-500",
        delay: 0.2
    },
    { 
        id: 4, 
        icon: <FiAward size={28} className="text-orange-400" />, 
        count: "5+", 
        label: "Years Experience",
        gradient: "from-orange-400 to-yellow-500",
        delay: 0.4
    }
];

const RentalStatistics = () => {
    return (
        <div className="relative py-24 bg-[#0B1121] overflow-hidden">
            
            {/* ব্যাকগ্রাউন্ড গ্লোয়িং ইফেক্টস (Abstract Background) */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] mix-blend-screen"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    
                    {/* বাম পাশ: টাইপোগ্রাফি ও ইনফরমেশন */}
                    <div className="lg:w-5/12 text-center lg:text-left">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                                Numbers That <br className="hidden lg:block" />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                                    Speak Trust
                                </span>
                            </h2>
                            <p className="text-gray-400 text-lg leading-relaxed mb-8">
                                We are proud to be the fastest-growing property rental platform. Our consistent growth is a testament to the trust our users place in us every single day.
                            </p>
                            
                            {/* ডেকোরেটিভ লাইন */}
                            <div className="w-24 h-1.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto lg:mx-0"></div>
                        </motion.div>
                    </div>

                    {/* ডান পাশ: ভাসমান গ্লাসমরফিজম কার্ডস (Asymmetrical Grid) */}
                    <div className="lg:w-7/12 w-full relative">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative">
                            {stats.map((stat, index) => (
                                <motion.div 
                                    key={stat.id}
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: stat.delay, ease: "easeOut" }}
                                    // ২য় কলামের কার্ডগুলোকে একটু নিচে নামিয়ে অ্যাসিমেট্রিকাল লুক দেওয়া হয়েছে
                                    className={`relative p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl hover:bg-white/[0.06] transition-all duration-300 group ${index % 2 !== 0 ? 'sm:mt-12' : ''}`}
                                >
                                    {/* কার্ডের ভেতরে গ্লোয়িং বর্ডার ইফেক্ট */}
                                    <div className="absolute inset-0 rounded-3xl bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none ${stat.gradient}"></div>
                                    
                                    <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center mb-6 shadow-inner border border-white/5 group-hover:scale-110 transition-transform duration-300">
                                        {stat.icon}
                                    </div>
                                    <h3 className={`text-4xl font-black mb-2 text-transparent bg-clip-text bg-gradient-to-r ${stat.gradient}`}>
                                        {stat.count}
                                    </h3>
                                    <p className="text-gray-300 font-medium tracking-wide">
                                        {stat.label}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default RentalStatistics;