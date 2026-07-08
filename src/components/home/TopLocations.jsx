"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';

// লোকেশন ডেটা (গ্রিড স্টাইলিংয়ের জন্য colSpan ব্যবহার করা হয়েছে)
const locations = [
    { 
        id: 1, 
        name: "Gulshan, Dhaka", 
        properties: "120+ Properties", 
        image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800", 
        colSpan: "md:col-span-2" 
    },
    { 
        id: 2, 
        name: "Banani, Dhaka", 
        properties: "85+ Properties", 
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800", 
        colSpan: "md:col-span-1" 
    },
    { 
        id: 3, 
        name: "Dhanmondi, Dhaka", 
        properties: "95+ Properties", 
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800", 
        colSpan: "md:col-span-1" 
    },
    { 
        id: 4, 
        name: "Bashundhara R/A", 
        properties: "150+ Properties", 
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80&w=800", 
        colSpan: "md:col-span-2" 
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: { staggerChildren: 0.2 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" } }
};

const TopLocations = () => {
    return (
        <div className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* সেকশন হেডার */}
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div>
                        <motion.h2 
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight"
                        >
                            Explore Top <span className="text-purple-600">Locations</span>
                        </motion.h2>
                        <motion.p 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true, delay: 0.2 }}
                            className="text-lg text-gray-600 max-w-xl"
                        >
                            Find your perfect home in the most popular and vibrant neighborhoods.
                        </motion.p>
                    </div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="mt-6 md:mt-0"
                    >
                        <Link href="/properties" className="group flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                            Explore All <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </motion.div>
                </div>

                {/* লোকেশন গ্রিড (Bento Grid Style) */}
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-6"
                >
                    {locations.map((location) => (
                        <motion.div 
                            key={location.id}
                            variants={itemVariants}
                            className={`relative h-[300px] rounded-3xl overflow-hidden group cursor-pointer ${location.colSpan}`}
                        >
                            {/* ব্যাকগ্রাউন্ড ইমেজ ও হোভার ইফেক্ট */}
                            <div 
                                className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                                style={{ backgroundImage: `url('${location.image}')` }}
                            ></div>
                            
                            {/* ডার্ক গ্রেডিয়েন্ট ওভারলে (লেখাকে স্পষ্ট করার জন্য) */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                            {/* টেক্সট কনটেন্ট */}
                            <div className="absolute bottom-0 left-0 p-8 w-full">
                                <h3 className="text-2xl font-bold text-white mb-2 transform group-hover:-translate-y-2 transition-transform duration-300">
                                    {location.name}
                                </h3>
                                <p className="text-gray-300 text-sm font-medium opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:-translate-y-2 transition-all duration-300">
                                    {location.properties}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
                
            </div>
        </div>
    );
};

export default TopLocations;