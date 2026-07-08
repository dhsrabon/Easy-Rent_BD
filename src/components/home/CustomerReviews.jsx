"use client";
import { motion } from 'framer-motion';
import { FaStar } from 'react-icons/fa';

// রিভিউ ডেটা
const reviews = [
    {
        id: 1,
        name: "Sarah Johnson",
        image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
        rating: 5,
        reviewCount: 103,
        comment: "PropertyRent made finding my new apartment a breeze. The booking process was seamless and the owner was very cooperative!"
    },
    {
        id: 2,
        name: "Michael Chen",
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
        rating: 5,
        reviewCount: 87,
        comment: "I love how transparent the pricing is. No hidden fees, and the property looked exactly like the pictures. Highly recommended."
    },
    {
        id: 3,
        name: "Emily Davis",
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150",
        rating: 4,
        comment: "Great customer support! I had an issue with my payment, but their 24/7 support team resolved it within minutes."
    },
    {
        id: 4,
        name: "David Smith",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
        rating: 5,
        comment: "The verified properties feature gave me peace of mind. I rented a beautiful house for my family and we couldn't be happier."
    }
];

const CustomerReviews = () => {
    // ইনফিনিট লুপকে স্মুথ করার জন্য রিভিউ অ্যারেটিকে কয়েকবার ডুপ্লিকেট করা হলো
    const duplicatedReviews = [...reviews, ...reviews, ...reviews, ...reviews];

    return (
        <div className="py-24 bg-gray-50 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
                
                {/* সেকশন হেডার */}
                <div className="text-center">
                    <motion.h2 
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight"
                    >
                        What Our <span className="text-blue-600">Tenants Say</span>
                    </motion.h2>
                    <motion.p 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true, delay: 0.2 }}
                        className="text-lg text-gray-600 max-w-2xl mx-auto"
                    >
                        Read real experiences from people who found their perfect home through our platform.
                    </motion.p>
                </div>
            </div>

            {/* ডাইনামিক রানিং স্লাইডার (Infinite Marquee) */}
            <div className="relative w-full flex overflow-hidden">
                {/* স্ক্রিনের দুই পাশে হালকা সাদা শ্যাডো (ফেড ইফেক্ট) */}
                <div className="absolute top-0 left-0 w-20 md:w-40 h-full bg-gradient-to-r from-gray-50 to-transparent z-10"></div>
                <div className="absolute top-0 right-0 w-20 md:w-40 h-full bg-gradient-to-l from-gray-50 to-transparent z-10"></div>

                <motion.div 
                    className="flex gap-8 pl-8"
                    // -50% এ গেলে আবার প্রথম থেকে শুরু হবে, তাই লুপটা বোঝা যাবে না
                    animate={{ x: ["0%", "-50%"] }} 
                    transition={{
                        ease: "linear",
                        duration: 30, // কত স্পিডে চলবে (সময় বাড়ালে স্পিড কমবে)
                        repeat: Infinity,
                    }}
                >
                    {duplicatedReviews.map((review, index) => (
                        <div 
                            key={`${review.id}-${index}`}
                            className="w-[350px] md:w-[450px] flex-shrink-0 bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-shadow duration-300"
                        >
                            <div className="flex items-center gap-4 mb-6">
                                <img 
                                    src={review.image} 
                                    alt={review.name} 
                                    className="w-16 h-16 rounded-full object-cover border-2 border-blue-100"
                                />
                                <div>
                                    <h3 className="text-lg font-bold text-gray-900">{review.name}</h3>
                                    <div className="flex items-center gap-2 mt-2">
                                        <div className="flex items-center gap-1 text-yellow-400">
                                            {[...Array(5)].map((star, i) => (
                                                <FaStar
                                                    key={`${review.id}-${i}`}
                                                    size={18}
                                                    className={i < review.rating ? "text-yellow-400" : "text-gray-200"}
                                                    aria-hidden="true"
                                                />
                                            ))}
                                        </div>
                                        <span className="text-xs font-semibold text-gray-600">({review.reviewCount})</span>
                                    </div>
                                </div>
                            </div>
                            <p className="text-gray-600 italic leading-relaxed">
                                "{review.comment}"
                            </p>
                        </div>
                    ))}
                </motion.div>
            </div>
            
        </div>
    );
};

export default CustomerReviews;