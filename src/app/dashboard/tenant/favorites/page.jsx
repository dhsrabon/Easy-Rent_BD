"use client";
import { useState } from 'react';
import { FiHeart, FiMapPin, FiTrash2, FiDollarSign } from 'react-icons/fi';

// Dummy Data (পরে আপনি ডাটাবেস থেকে ইউজারের ফেভারিটগুলো আনবেন)
const initialFavorites = [
    {
        id: "FAV-01",
        propertyName: "Luxury Modern Apartment",
        image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=150",
        location: "Gulshan 2, Dhaka",
        price: 18000,
        rentType: "Monthly"
    },
    {
        id: "FAV-02",
        propertyName: "Cozy Downtown Studio",
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=150",
        location: "Banani, Dhaka",
        price: 12000,
        rentType: "Monthly"
    },
    {
        id: "FAV-03",
        propertyName: "Riverside Villa",
        image: "https://images.unsplash.com/photo-1484154218962-a197022b5958?auto=format&fit=crop&q=80&w=150",
        location: "Dhanmondi, Dhaka",
        price: 25000,
        rentType: "Monthly"
    }
];

export default function MyFavoritesPage() {
    const [favorites, setFavorites] = useState(initialFavorites);

    // Remove Favorite Handler
    const handleRemoveFavorite = (id) => {
        // UI থেকে রিমুভ করা হচ্ছে (পরে এখানে ডাটাবেসের DELETE API কল হবে)
        const updatedFavorites = favorites.filter((fav) => fav.id !== id);
        setFavorites(updatedFavorites);
    };

    return (
        <div className="p-4 md:p-8 w-full bg-gray-50 min-h-screen">
            
            {/* Header Section */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">My Favorites</h1>
                <p className="text-gray-500">View and manage all the properties you have saved.</p>
            </div>

            {/* Table Section */}
            <div className="bg-white rounded-[2rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gray-50 border-b border-gray-100 text-gray-500 text-sm uppercase tracking-wider">
                                <th className="p-6 font-semibold">Property</th>
                                <th className="p-6 font-semibold">Location</th>
                                <th className="p-6 font-semibold">Price</th>
                                <th className="p-6 font-semibold text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {favorites.map((fav) => (
                                <tr key={fav.id} className="hover:bg-gray-50/50 transition-colors group">
                                    
                                    {/* Property Name & Image */}
                                    <td className="p-6">
                                        <div className="flex items-center gap-4">
                                            <div className="w-16 h-12 rounded-xl overflow-hidden bg-gray-200 shrink-0">
                                                <img src={fav.image} alt={fav.propertyName} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-900">{fav.propertyName}</h3>
                                            </div>
                                        </div>
                                    </td>

                                    {/* Location */}
                                    <td className="p-6 text-gray-600">
                                        <div className="flex items-center gap-2">
                                            <FiMapPin className="text-blue-500" />
                                            {fav.location}
                                        </div>
                                    </td>

                                    {/* Price */}
                                    <td className="p-6">
                                        <div className="font-bold text-blue-600 flex items-center">
                                            <span className="text-lg">৳{fav.price}</span>
                                            <span className="text-sm text-gray-400 font-normal ml-1">/ {fav.rentType}</span>
                                        </div>
                                    </td>

                                    {/* Action (Remove) */}
                                    <td className="p-6 text-right">
                                        <button 
                                            onClick={() => handleRemoveFavorite(fav.id)}
                                            className="px-4 py-2 bg-red-50 text-red-600 hover:bg-red-500 hover:text-white rounded-xl font-semibold transition-all flex items-center gap-2 ml-auto"
                                        >
                                            <FiTrash2 /> Remove
                                        </button>
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                
                {/* Empty State (When no favorites exist) */}
                {favorites.length === 0 && (
                    <div className="p-12 text-center flex flex-col items-center justify-center">
                        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                            <FiHeart size={32} className="text-gray-300" />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">No favorites yet</h3>
                        <p className="text-gray-500">You haven't saved any properties to your favorites.</p>
                    </div>
                )}
            </div>
        </div>
    );
}