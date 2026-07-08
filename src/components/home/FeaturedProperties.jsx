"use client";
import { useState, useEffect } from 'react';
import PropertyCard from './PropertyCard'; 
import { apiUrl } from '@/lib/utils';

export default function FeaturedProperties() {
    const [properties, setProperties] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchProperties = async () => {
            try {
                // 🛠️ API কল করা হচ্ছে
                const res = await fetch(apiUrl('/api/properties'));
                const data = await res.json();
                
                // 🛠️ ব্রাউজারের কনসোলে দেখার জন্য এই লাইনটি অ্যাড করা হলো
                console.log("API Response Data:", data); 
                
                if (res.ok) {
                    let propertyList = [];
                    
                    // ডেটা যেভাবেই আসুক, সেটা অ্যারে (Array) আকারে বের করে আনা
                    if (Array.isArray(data)) {
                        propertyList = data;
                    } else if (data && Array.isArray(data.properties)) {
                        propertyList = data.properties;
                    } else if (data && Array.isArray(data.data)) {
                        propertyList = data.data;
                    }
                    
                    setProperties(propertyList.slice(0, 3)); 
                } else {
                    console.log("Response not OK:", res.status);
                }
            } catch (error) {
                console.error("Failed to fetch featured properties:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchProperties();
    }, []);

    return (
        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="text-center">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
                    Featured Properties
                </p>
                <h2 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
                    Find your perfect place
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
                    Browse handpicked homes and rentals that match your lifestyle and budget.
                </p>
            </div>

            <div className="mt-12">
                {isLoading ? (
                    <div className="flex justify-center items-center h-40 text-blue-600 font-semibold animate-pulse">
                        Loading database properties...
                    </div>
                ) : properties.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
                        {properties.map((property) => (
                            <PropertyCard key={property._id} property={property} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center text-gray-400 py-10">
                        No properties found in the database.
                    </div>
                )}
            </div>
        </section>
    );
}