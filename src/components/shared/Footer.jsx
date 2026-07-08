import Link from 'next/link';
import { FiMapPin, FiPhone, FiMail, FiFacebook, FiTwitter, FiInstagram, FiLinkedin } from 'react-icons/fi';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 pt-16 pb-8 mt-20">
            <div className="max-w-7xl mx-auto px-4 md:px-8">
                
                {/* 🌟 Top Section: 4 Column Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
                    
                    {/* Column 1: Brand Info */}
                    <div className="space-y-4">
                        <Link href="/" className="flex flex-col items-start justify-center w-fit group">
                            <img 
                                src="/nav-logo.png" 
                                alt="Easy-RentBD Logo" 
                                className="h-10 md:h-12 w-auto object-contain group-hover:scale-105 transition-transform duration-300 origin-left" 
                            />
                            <span className="text-[14px] font-black text-[#9333EA] tracking-tight mt-1 leading-none">
                                Easy-RentBD
                            </span>
                        </Link>
                        <p className="text-gray-500 text-sm leading-relaxed max-w-xs pt-2">
                            Discover comfortable apartments, luxury houses, and cozy rooms tailored perfectly to your lifestyle and budget in Bangladesh.
                        </p>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h4 className="text-gray-900 font-bold mb-5 text-lg">Quick Links</h4>
                        <ul className="space-y-3 text-sm font-medium text-gray-500">
                            <li><Link href="/" className="hover:text-blue-600 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Home</Link></li>
                            <li><Link href="/properties" className="hover:text-blue-600 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> All Properties</Link></li>
                            <li><Link href="/dashboard/owner/add-property" className="hover:text-blue-600 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Add Property</Link></li>
                            <li><Link href="/login" className="hover:text-blue-600 transition-colors flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> Login / Register</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Contact Info */}
                    <div>
                        <h4 className="text-gray-900 font-bold mb-5 text-lg">Contact Us</h4>
                        <ul className="space-y-4 text-sm font-medium text-gray-500">
                            <li className="flex items-start gap-3">
                                <div className="p-2 bg-blue-50 rounded-lg text-blue-600 mt-0.5"><FiMapPin size={16} /></div>
                                <span>Dhaka, Bangladesh<br/>1212, Gulshan</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="p-2 bg-blue-50 rounded-lg text-blue-600"><FiPhone size={16} /></div>
                                <span>+880 1234 567890</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <div className="p-2 bg-blue-50 rounded-lg text-blue-600"><FiMail size={16} /></div>
                                <span>support@easyrentbd.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Social Links */}
                    <div>
                        <h4 className="text-gray-900 font-bold mb-5 text-lg">Follow Us</h4>
                        <p className="text-gray-500 text-sm mb-4 font-medium">Stay updated with our latest properties and offers.</p>
                        <div className="flex items-center gap-3">
                            <a href="#" className="p-2.5 bg-gray-50 text-gray-600 rounded-full hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-1">
                                <FiFacebook size={18} />
                            </a>
                            <a href="#" className="p-2.5 bg-gray-50 text-gray-600 rounded-full hover:bg-blue-400 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-1">
                                <FiTwitter size={18} />
                            </a>
                            <a href="#" className="p-2.5 bg-gray-50 text-gray-600 rounded-full hover:bg-pink-600 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-1">
                                <FiInstagram size={18} />
                            </a>
                            <a href="#" className="p-2.5 bg-gray-50 text-gray-600 rounded-full hover:bg-blue-700 hover:text-white transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-1">
                                <FiLinkedin size={18} />
                            </a>
                        </div>
                    </div>

                </div>

                {/* 🌟 Bottom Section: Copyright & Legal */}
                <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-400 font-medium">
                        &copy; {new Date().getFullYear()} <span className="text-gray-600 font-bold">Easy-RentBD</span>. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-sm text-gray-400 font-medium">
                        <Link href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-blue-600 transition-colors">Terms of Service</Link>
                    </div>
                </div>
                
            </div>
        </footer>
    );
};

export default Footer;