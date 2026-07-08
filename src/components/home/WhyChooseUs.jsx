"use client";
import { motion } from 'framer-motion';
import { FiShield, FiCheckCircle, FiDollarSign, FiHeadphones } from 'react-icons/fi';

// 🌟 কার্ডগুলোর ভেতরে একদম ভিন্ন এবং সফট কালার কম্বিনেশন
const features = [
    {
        id: 1,
        icon: <FiShield size={28} />,
        title: "Secure & Transparent",
        description: "Our platform ensures a transparent marketplace with highly secure transactions for both tenants and owners.",
        theme: {
            card: "bg-blue-50/80 border-blue-100 hover:bg-blue-100/60 hover:shadow-xl hover:shadow-blue-200/40",
            icon: "bg-white text-blue-600 shadow-sm group-hover:bg-blue-600 group-hover:text-white group-hover:shadow-blue-300",
            title: "text-blue-950 group-hover:text-blue-700",
            desc: "text-blue-900/70"
        }
    },
    {
        id: 2,
        icon: <FiCheckCircle size={28} />,
        title: "Verified Properties",
        description: "Every property listed on our platform goes through a strict verification process to ensure quality and safety.",
        theme: {
            card: "bg-emerald-50/80 border-emerald-100 hover:bg-emerald-100/60 hover:shadow-xl hover:shadow-emerald-200/40",
            icon: "bg-white text-emerald-600 shadow-sm group-hover:bg-emerald-600 group-hover:text-white group-hover:shadow-emerald-300",
            title: "text-emerald-950 group-hover:text-emerald-700",
            desc: "text-emerald-900/70"
        }
    },
    {
        id: 3,
        icon: <FiDollarSign size={28} />,
        title: "No Hidden Charges",
        description: "Pay only for what you see. We believe in clear pricing without any unexpected fees or hidden costs.",
        theme: {
            card: "bg-orange-50/80 border-orange-100 hover:bg-orange-100/60 hover:shadow-xl hover:shadow-orange-200/40",
            icon: "bg-white text-orange-600 shadow-sm group-hover:bg-orange-500 group-hover:text-white group-hover:shadow-orange-300",
            title: "text-orange-950 group-hover:text-orange-700",
            desc: "text-orange-900/70"
        }
    },
    {
        id: 4,
        icon: <FiHeadphones size={28} />,
        title: "24/7 Premium Support",
        description: "Our dedicated support team is always available to assist you with your bookings and inquiries.",
        theme: {
            card: "bg-rose-50/80 border-rose-100 hover:bg-rose-100/60 hover:shadow-xl hover:shadow-rose-200/40",
            icon: "bg-white text-rose-600 shadow-sm group-hover:bg-rose-600 group-hover:text-white group-hover:shadow-rose-300",
            title: "text-rose-950 group-hover:text-rose-700",
            desc: "text-rose-900/70"
        }
    }
];

// ফ্রেমার মোশন এনিমেশন
const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.15 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const WhyChooseUs = () => {
    return (
        <div className="py-24 bg-white relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* সেকশন হেডার */}
                <div className="text-center mb-16">
                    <motion.h2 
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl font-black text-gray-900 mb-4 tracking-tight"
                    >
                       Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 to-purple-500">Easy-RentBD?</span>
                    </motion.h2>
                    <motion.p 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true, delay: 0.2 }}
                        className="text-lg text-gray-500 max-w-2xl mx-auto font-medium"
                    >
                        We provide a seamless, secure, and hassle-free experience for finding or listing your next property.
                    </motion.p>
                </div>

                {/* ফিচার কার্ডস গ্রিড */}
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
                >
                    {features.map((feature) => (
                        <motion.div 
                            key={feature.id}
                            variants={itemVariants}
                            // 🌟 bg-white রিমুভ করে ডাইনামিক ব্যাকগ্রাউন্ড দেওয়া হয়েছে
                            className={`border rounded-[2rem] p-8 hover:-translate-y-2 transition-all duration-300 group cursor-default ${feature.theme.card}`}
                        >
                            {/* আইকন বক্স (এখন ডিফল্টভাবে সাদা থাকবে, হোভারে কালারফুল হবে) */}
                            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 transition-all duration-300 group-hover:scale-110 ${feature.theme.icon}`}>
                                {feature.icon}
                            </div>
                            
                            {/* টেক্সট কনটেন্ট */}
                            <h3 className={`text-xl font-extrabold mb-3 transition-colors duration-300 ${feature.theme.title}`}>
                                {feature.title}
                            </h3>
                            <p className={`leading-relaxed text-sm font-medium transition-colors duration-300 ${feature.theme.desc}`}>
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
                
            </div>
        </div>
    );
};

export default WhyChooseUs;