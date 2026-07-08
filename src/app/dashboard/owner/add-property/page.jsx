"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { FiArrowLeft, FiUploadCloud, FiX, FiLink } from 'react-icons/fi';
import { useDropzone } from 'react-dropzone';
import Link from 'next/link';
import { toast } from 'react-hot-toast';
import { apiUrl } from '@/lib/utils';

export default function AddPropertyPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    
    // 🌟 formData তে 'type' যুক্ত করা হয়েছে
    const [formData, setFormData] = useState({
        title: '', type: '', description: '', location: '', rent: '', 
        bedrooms: '', bathrooms: '', size: '', imageUrlInput: ''
    });

    const { getRootProps, getInputProps } = useDropzone({
        accept: { 'image/*': [] },
        maxFiles: 1,
        onDrop: (acceptedFiles) => {
            const selectedFile = acceptedFiles[0];
            setFile(selectedFile);
            setPreview(URL.createObjectURL(selectedFile));
            setFormData(prev => ({ ...prev, imageUrlInput: '' })); 
        }
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        let finalImageUrl = "";

        if (file) {
            const imageData = new FormData();
            imageData.append('image', file);
            
            try {
                const res = await fetch(`https://api.imgbb.com/1/upload?key=f5938fd28f9a724eeb48376c19bb699d`, {
                    method: 'POST',
                    body: imageData
                });
                const data = await res.json();
                
                if (data.success) {
                    finalImageUrl = data.data.url;
                } else {
                    toast.error(data.error?.message || "Image upload failed API error");
                    setIsLoading(false);
                    return; 
                }
            } catch (err) {
                console.error("ImgBB Catch Error:", err);
                toast.error("Image upload network error!");
                setIsLoading(false);
                return;
            }
        } else if (formData.imageUrlInput.trim() !== "") {
            finalImageUrl = formData.imageUrlInput.trim();
        } else {
            toast.error("Please upload an image or provide an Image URL!");
            setIsLoading(false);
            return;
        }

        // 🌟 Payload এ 'type' ফিল্ড পাঠানো হচ্ছে
        const payload = { 
            title: formData.title,
            type: formData.type, // Added Property Type
            description: formData.description,
            location: formData.location,
            image: finalImageUrl, 
            rent: Number(formData.rent), 
            bedrooms: Number(formData.bedrooms), 
            bathrooms: Number(formData.bathrooms), 
            size: Number(formData.size) 
        };

        try {
            const token = localStorage.getItem('token');
            const response = await fetch(apiUrl('/api/properties/add-property'), {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json', 
                    'Authorization': `Bearer ${token}` 
                },
                body: JSON.stringify(payload)
            });

            if (response.ok) {
                toast.success('Property added successfully!');
                router.push('/dashboard/owner/my-properties');
            } else {
                toast.error('Failed to add property in Database');
            }
        } catch (error) {
            toast.error('Backend Network error!');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="p-8 max-w-3xl mx-auto bg-white rounded-[2.5rem] shadow-2xl shadow-purple-900/10 border border-purple-50 my-10 relative overflow-hidden">
            
            {/* Top Unique Gradient Bar */}
            <div className="absolute top-0 left-0 w-full h-3 bg-gradient-to-r from-purple-900 via-purple-700 to-fuchsia-500"></div>

            <Link href="/dashboard/owner" className="flex items-center text-purple-700 hover:text-purple-900 transition-colors mb-6 font-bold w-fit">
                <FiArrowLeft className="mr-2" /> Back to Dashboard
            </Link>
            
            <h1 className="text-3xl font-black mb-8 text-gray-900 tracking-tight">Add New Property</h1>
            
            <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* 🌟 Title (Full Width) */}
                <input type="text" name="title" value={formData.title} placeholder="Property Title" required 
                    className="w-full p-4 border border-gray-200 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all text-gray-700" onChange={handleChange} />
                
                {/* 🌟 Property Type & Location (2 Columns on Desktop) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="relative">
                        <select
                            name="type"
                            value={formData.type}
                            onChange={handleChange}
                            className={`w-full p-4 border border-gray-200 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all appearance-none cursor-pointer ${formData.type === "" ? "text-gray-400" : "text-gray-700"}`}
                            required
                        >
                            <option value="" disabled hidden>Select Property Type</option>
                            <option value="Apartment">Apartment</option>
                            <option value="House">House</option>
                            <option value="Villa">Villa</option>
                            <option value="Room">Room (Sublet)</option>
                            <option value="Commercial">Commercial Space</option>
                        </select>
                        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-400">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                        </div>
                    </div>

                    <input type="text" name="location" value={formData.location} placeholder="Location (e.g. Gulshan, Dhaka)" required 
                        className="w-full p-4 border border-gray-200 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all text-gray-700" onChange={handleChange} />
                </div>
                
                {/* 🌟 Rent & Size */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <input type="number" name="rent" value={formData.rent} placeholder="Rent (৳) per month" required 
                        className="w-full p-4 border border-gray-200 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all text-gray-700" onChange={handleChange} />
                    <input type="number" name="size" value={formData.size} placeholder="Size (sq ft)" required 
                        className="w-full p-4 border border-gray-200 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all text-gray-700" onChange={handleChange} />
                </div>

                {/* 🌟 Bedrooms & Bathrooms */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <input type="number" name="bedrooms" value={formData.bedrooms} placeholder="Number of Bedrooms" required 
                        className="w-full p-4 border border-gray-200 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all text-gray-700" onChange={handleChange} />
                    <input type="number" name="bathrooms" value={formData.bathrooms} placeholder="Number of Bathrooms" required 
                        className="w-full p-4 border border-gray-200 rounded-2xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all text-gray-700" onChange={handleChange} />
                </div>
                
                {/* Premium Dropzone Area */}
                <div className="bg-gray-50 p-1 rounded-3xl border border-gray-100">
                    <div {...getRootProps()} className="border-2 border-dashed border-gray-300 rounded-3xl p-8 text-center cursor-pointer hover:border-purple-500 hover:bg-purple-50/50 transition-all duration-300 bg-white group">
                        <input {...getInputProps()} />
                        {preview ? (
                            <div className="relative inline-block">
                                <img src={preview} alt="preview" className="h-44 rounded-2xl object-cover shadow-md" />
                                <button type="button" onClick={(e) => { e.stopPropagation(); setFile(null); setPreview(null); }} className="absolute -top-3 -right-3 bg-red-500 text-white rounded-full p-1.5 shadow-lg hover:scale-110 transition-transform"><FiX /></button>
                            </div>
                        ) : (
                            <div className="flex flex-col items-center">
                                <div className="p-4 bg-gray-50 rounded-full shadow-sm mb-3 group-hover:scale-110 transition-transform duration-300">
                                    <FiUploadCloud size={32} className="text-purple-600" />
                                </div>
                                <p className="font-bold text-gray-600">Drag & drop your image</p>
                                <p className="text-xs text-gray-400 mt-1">or click to browse from device</p>
                            </div>
                        )}
                    </div>

                    {/* Divider OR */}
                    <div className="flex items-center gap-4 px-6 py-4">
                        <hr className="flex-1 border-gray-200" />
                        <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">OR</span>
                        <hr className="flex-1 border-gray-200" />
                    </div>

                    {/* Optional Image URL Input */}
                    <div className="px-4 pb-4">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                <FiLink className="text-gray-400" />
                            </div>
                            <input 
                                type="url" 
                                name="imageUrlInput" 
                                value={formData.imageUrlInput}
                                disabled={!!file} 
                                placeholder={file ? "File selected (Clear to use URL)" : "Paste Image URL (Optional)"}
                                className="w-full pl-11 pr-4 py-4 border border-gray-200 rounded-2xl bg-white focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed text-gray-700" 
                                onChange={handleChange} 
                            />
                        </div>
                    </div>
                </div>

                <textarea name="description" value={formData.description} placeholder="Describe the property in details..." required 
                    className="w-full p-4 border border-gray-200 rounded-2xl bg-gray-50 h-32 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition-all resize-none text-gray-700" onChange={handleChange} />
                
                {/* Rounded Gradient Button */}
                <button type="submit" disabled={isLoading} 
                    className="w-full bg-gradient-to-r from-purple-900 via-purple-700 to-fuchsia-600 text-white py-4 rounded-full font-bold text-lg hover:shadow-xl hover:shadow-purple-500/40 hover:-translate-y-1 active:scale-[0.98] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed">
                    {isLoading ? "Uploading Property..." : "Submit Property"}
                </button>
            </form>
        </div>
    );
}