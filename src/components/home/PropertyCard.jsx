"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FiMapPin, FiStar } from 'react-icons/fi';
import { FaBed, FaBath, FaVectorSquare } from 'react-icons/fa'; 

export default function PropertyCard({ property }) {
    if (!property) return null;

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            whileHover={{ y: -5 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="bg-white rounded-[20px] border border-gray-100 shadow-sm overflow-hidden flex flex-col w-full max-w-[320px] group hover:shadow-[0_10px_25px_rgb(0,0,0,0.08)] transition-all duration-300"
        >
            {/* 🌟 Image Section - Height কমানো হয়েছে (h-40) */}
            <div className="relative h-40 w-full bg-gray-100 overflow-hidden">
                <img 
                    src={property.image} 
                    alt={property.title} 
                    className="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=800' }} 
                />
                <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm text-emerald-600 font-bold text-[10px] uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                    Available
                </div>
            </div>

            {/* 🌟 Content Section - Padding কমানো হয়েছে (p-4) */}
            <div className="p-4 flex flex-col flex-grow">
                
                {/* Title */}
                <h3 className="text-[17px] font-black text-gray-900 mb-1.5 truncate group-hover:text-blue-600 transition-colors duration-300">
                    {property.title}
                </h3>
                
                {/* 🌟 Location & Rating (এক লাইনে আনা হয়েছে জায়গা বাঁচাতে) */}
                <div className="flex justify-between items-center mb-3">
                    <div className="flex items-center gap-1 text-gray-500">
                        <FiMapPin className="text-blue-500 shrink-0" size={13} />
                        <span className="text-xs font-medium truncate max-w-[140px]">{property.location}</span>
                    </div>
                    
                    <div className="flex items-center gap-1 bg-amber-50 px-2 py-0.5 rounded-md">
                        <FiStar className="fill-amber-400 text-amber-400" size={11} />
                        <span className="text-[10px] font-bold text-amber-600">4.0</span>
                    </div>
                </div>

                {/* 🌟 Stats Grid - Slim & Clean (বক্স বাদ দিয়ে স্লিম লাইন করা হয়েছে) */}
                <div className="flex justify-between items-center border-y border-gray-100/80 py-2.5 mb-3.5">
                    <div className="flex items-center gap-1.5">
                        <FaBed className="text-gray-400" size={14} />
                        <span className="text-sm font-bold text-gray-700">{property.bedrooms}</span>
                    </div>
                    <div className="w-px h-4 bg-gray-200"></div>
                    <div className="flex items-center gap-1.5">
                        <FaBath className="text-gray-400" size={13} />
                        <span className="text-sm font-bold text-gray-700">{property.bathrooms}</span>
                    </div>
                    <div className="w-px h-4 bg-gray-200"></div>
                    <div className="flex items-center gap-1.5">
                        <FaVectorSquare className="text-gray-400" size={12} />
                        <span className="text-sm font-bold text-gray-700">{property.size} <span className="text-[10px] text-gray-400 font-normal">sqft</span></span>
                    </div>
                </div>

                {/* 🌟 Footer Price & Action */}
                <div className="mt-auto flex items-center justify-between">
                    <div>
                        <span className="text-[20px] font-black text-blue-600 tracking-tight leading-none">৳ {property.rent?.toLocaleString()}</span>
                        <span className="text-[9px] text-gray-400 font-bold block uppercase tracking-widest mt-1">per month</span>
                    </div>
                    <Link 
                        href={`/properties/${property._id}`} 
                        className="bg-gray-900 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-blue-600 transition-colors duration-300 shadow-sm"
                    >
                        View Details
                    </Link>
                </div>
            </div>
        </motion.div>
    );
}