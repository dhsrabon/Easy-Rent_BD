"use client";
import { useState } from 'react';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';
import { FiLock, FiShield, FiCheckCircle, FiHome, FiCalendar } from 'react-icons/fi';
import { toast } from 'react-hot-toast';

// ১. Stripe Promise (আপনার আসল পাবলিশেবল কি এখানে বসবে)
const stripePromise = loadStripe('pk_test_TYooMQauvdEDq54NiTphI7jx');

// ২. Checkout Form Component
const CheckoutForm = ({ bookingId }) => {
    const stripe = useStripe();
    const elements = useElements();
    const [error, setError] = useState(null);
    const [processing, setProcessing] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();
        if (!stripe || !elements) return;

        setProcessing(true);
        const card = elements.getElement(CardElement);

        if (card == null) {
            setProcessing(false);
            return;
        }

        // Stripe API কল
        const { error, paymentMethod } = await stripe.createPaymentMethod({
            type: 'card',
            card,
        });

        if (error) {
            setError(error.message);
            setProcessing(false);
        } else {
            setError(null);
            console.log('[PaymentMethod]', paymentMethod);
            // এখানে ব্যাকএন্ডে রিকোয়েস্ট পাঠাবেন পেমেন্ট কনফার্ম করার জন্য
            toast.success(`Payment successful for booking ID: ${bookingId}`);
            setProcessing(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-xl">
                <CardElement 
                    options={{
                        style: {
                            base: {
                                fontSize: '16px',
                                color: '#1f2937',
                                '::placeholder': { color: '#9ca3af' },
                                iconColor: '#2563eb',
                            },
                            invalid: { color: '#ef4444', iconColor: '#ef4444' },
                        },
                    }} 
                />
            </div>
            
            {error && <p className="text-red-500 text-sm font-semibold flex items-center gap-1"> {error}</p>}
            
            <button
                type="submit"
                disabled={!stripe || processing}
                className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 shadow-[0_8px_20px_rgb(37,99,235,0.2)]"
            >
                {processing ? "Processing Secure Payment..." : (
                    <>Pay ৳18000 Securely <FiLock /></>
                )}
            </button>

            <div className="flex items-center justify-center gap-2 text-sm text-gray-500 font-medium">
                <FiShield className="text-green-500" />
                Payments are securely processed by Stripe.
            </div>
        </form>
    );
};

// ৩. Main Checkout Page Component (Dynamic Route)
export default function CheckoutPage({ params }) {
    // URL থেকে আইডিটি রিসিভ করা হচ্ছে
    const { id } = params; 

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 py-12 px-4 md:px-8">
            <div className="max-w-5xl mx-auto">
                
                {/* Header */}
                <div className="text-center mb-10">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Complete Your Booking</h1>
                    <p className="text-gray-500">You're almost there! Complete your payment for Booking ID: <span className="font-bold text-gray-700">{id}</span></p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    
                    {/* Left Column: Booking Summary */}
                    <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>
                        
                        <div className="flex gap-4 mb-6 pb-6 border-b border-gray-100">
                            <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gray-100 shrink-0">
                                <img 
                                    src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=150" 
                                    alt="Property" 
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900 text-lg">Luxury Modern Apartment</h3>
                                <p className="text-gray-500 text-sm mb-2 flex items-center gap-1"><FiHome /> Entire Apartment</p>
                                <p className="text-gray-500 text-sm flex items-center gap-1"><FiCalendar /> Move in: <span className="font-semibold text-gray-700">Oct 01, 2026</span></p>
                            </div>
                        </div>

                        <div className="space-y-4 text-gray-600">
                            <div className="flex justify-between">
                                <span>Monthly Rent</span>
                                <span className="font-semibold text-gray-900">৳18000</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Platform Fee</span>
                                <span className="font-semibold text-gray-900">৳0</span>
                            </div>
                            <div className="flex justify-between pt-4 border-t border-gray-100 text-lg font-bold text-gray-900">
                                <span>Total Amount</span>
                                <span>৳18000</span>
                            </div>
                        </div>
                        
                        <div className="mt-8 bg-blue-50 p-4 rounded-xl flex gap-3 text-blue-700 text-sm">
                            <FiCheckCircle className="shrink-0 mt-0.5" size={18} />
                            <p>Free cancellation up to 48 hours before the move-in date.</p>
                        </div>
                    </div>

                    {/* Right Column: Payment Form */}
                    <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">Payment Details</h2>
                        
                        {/* Stripe Elements Provider Wrapper */}
                        <Elements stripe={stripePromise}>
                            <CheckoutForm bookingId={id} />
                        </Elements>
                    </div>

                </div>
            </div>
        </div>
    );
}