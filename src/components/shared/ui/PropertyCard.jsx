"use client";
import Link from 'next/link';
import { FiMapPin } from 'react-icons/fi';
import { BiBed, BiBath, BiArea } from 'react-icons/bi';

const PropertyCard = ({ property }) => {
    return (
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 group flex flex-col h-full">
            {/* Image Section */}
            <div className="relative h-64 overflow-hidden flex-shrink-0">
                <img 
                    src={property.image} 
                    alt={property.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-4 py-1.5 rounded-full text-sm font-bold text-blue-600 shadow-sm">
                    {property.type}
                </div>
                <div className="absolute bottom-4 right-4 bg-blue-600 px-4 py-1.5 rounded-xl text-white font-bold shadow-lg">
                    ${property.price} <span className="text-sm font-normal">/mo</span>
                </div>
            </div>

            {/* Content Section */}
            <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                    <FiMapPin className="text-blue-500" />
                    <span>{property.location}</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4 truncate group-hover:text-blue-600 transition-colors">
                    {property.title}
                </h3>

                {/* Amenities */}
                <div className="flex items-center justify-between py-4 border-y border-gray-100 mb-5 mt-auto">
                    <div className="flex items-center gap-2 text-gray-600">
                        <BiBed className="text-xl text-blue-400" />
                        <span className="font-semibold">{property.beds} <span className="text-sm font-normal text-gray-400">Beds</span></span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                        <BiBath className="text-xl text-blue-400" />
                        <span className="font-semibold">{property.baths} <span className="text-sm font-normal text-gray-400">Baths</span></span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                        <BiArea className="text-xl text-blue-400" />
                        <span className="font-semibold">{property.size} <span className="text-sm font-normal text-gray-400">sqft</span></span>
                    </div>
                </div>

                {/* Action Button */}
                <Link href={`/properties/${property.id}`} className="block w-full text-center py-3 bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white rounded-xl font-semibold transition-all duration-300">
                    View Details
                </Link>
            </div>
        </div>
    );
};

export default PropertyCard;