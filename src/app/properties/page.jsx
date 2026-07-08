"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { FiMapPin, FiHome, FiMaximize } from 'react-icons/fi';
import { apiUrl } from '@/lib/utils';

export default function AllPropertiesPage() {
    const [properties, setProperties] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchProperties();
    }, []);

    const fetchProperties = async () => {
        setIsLoading(true);
        try {
            // 🛠️ এখানে সঠিক API লিংকটি দেওয়া হয়েছে
            const res = await fetch(apiUrl('/api/properties/all'));
            const data = await res.json();
            
            if (res.ok) {
                // শুধু Approved প্রপার্টিগুলোই এখানে আসবে
                setProperties(data);
            } else {
                console.error("Failed to fetch properties");
            }
        } catch (error) {
            console.error("Error fetching properties:", error);
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) return <div className="flex justify-center items-center min-h-screen font-bold text-blue-600 text-xl">Loading Properties...</div>;

    return (
        <div className="container mx-auto px-4 py-8 min-h-screen bg-gray-50">
            <div className="text-center mb-10">
                <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">Explore All Properties</h1>
                <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto">Find your dream home from our list of approved properties.</p>
            </div>

            {properties.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {properties.map((property) => (
                        <div key={property._id} className="bg-white rounded-[28px] shadow-sm border border-gray-100 overflow-hidden hover:shadow-2xl transition-transform duration-500 ease-out hover:-translate-y-1">
                            
                            {/* প্রপার্টি ইমেজ */}
                            <div className="h-52 bg-gray-200 w-full overflow-hidden relative">
                                {property.image ? (
                                    <img src={property.image} alt={property.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
                                ) : (
                                    <div className="flex items-center justify-center h-full text-gray-400 font-medium">No Image Available</div>
                                )}
                                <div className="absolute top-3 right-3 bg-white/95 px-3 py-1 rounded-full text-[11px] font-bold text-green-600 shadow-sm">
                                    Available
                                </div>
                            </div>
                            
                            {/* প্রপার্টি ডিটেইলস */}
                            <div className="p-5">
                                <h2 className="text-xl font-bold text-gray-900 mb-2 truncate">{property.title}</h2>
                                <p className="text-gray-500 flex items-center gap-2 mb-4 text-sm">
                                    <FiMapPin className="text-blue-500" /> {property.location}
                                </p>
                                
                                <div className="grid grid-cols-3 gap-3 mb-5 text-[13px] text-gray-600 bg-gray-50 p-3 rounded-2xl border border-gray-100">
                                    <div className="flex flex-col items-center gap-1">
                                        <FiHome size={16} className="text-gray-400" />
                                        <span>{property.bedrooms} Beds</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-1">
                                        <FiHome size={16} className="text-gray-400" />
                                        <span>{property.bathrooms} Baths</span>
                                    </div>
                                    <div className="flex flex-col items-center gap-1">
                                        <FiMaximize size={16} className="text-gray-400" />
                                        <span>{property.size} sqft</span>
                                    </div>
                                </div>
                                
                                {/* দাম এবং ভিউ বাটন */}
                                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                                    <div>
                                        <p className="text-2xl font-black text-blue-600">৳ {property.rent?.toLocaleString()}</p>
                                        <p className="text-xs text-gray-500">per month</p>
                                    </div>
                                    <Link 
                                        href={`/properties/${property._id}`} 
                                        className="inline-flex justify-center items-center bg-gray-900 hover:bg-blue-600 text-white px-5 py-2.5 rounded-2xl font-medium transition duration-300"
                                    >
                                        View Details
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center text-gray-500 mt-20 bg-white p-10 rounded-3xl border border-gray-100 shadow-sm max-w-lg mx-auto">
                    <h3 className="text-2xl font-bold mb-3 text-gray-800">No Properties Found</h3>
                    <p>There are currently no approved properties available. Please check back later!</p>
                </div>
            )}
        </div>
    );
}