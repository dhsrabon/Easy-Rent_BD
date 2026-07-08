import Navbar from '@/components/shared/Navbar';
import Footer from '@/components/shared/Footer';
import { Toaster } from 'react-hot-toast'; // 🛠️ Toaster ইমপোর্ট করা হলো
import './globals.css';

export const metadata = {
  title: 'PropertyRent - Find Your Dream Home',
  description: 'Rent and Book properties easily.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-gray-50 text-gray-900">
        {/* 🛠️ এখানে Toaster যোগ করা হয়েছে, এটি পুরো অ্যাপে কাজ করবে */}
        <Toaster 
            position="top-right" 
            toastOptions={{
                duration: 4000,
                style: {
                    borderRadius: '16px',
                    background: '#333',
                    color: '#fff',
                },
            }} 
        />
        
        <Navbar />
        <main className="flex-grow">
            {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}