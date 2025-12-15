import React, { useState } from 'react';
import { assets } from '../assets/assets'; // Assuming you have location/phone icons here
import { toast } from 'react-toastify'; 
import { FaAddressBook } from "react-icons/fa";
import { TfiEmail } from "react-icons/tfi";
import { FaSquarePhone } from "react-icons/fa6";

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // 💡 Implement actual form submission logic here (e.g., Axios to a server endpoint)
        console.log('Form Submitted:', formData);
        
        // Reset form and show success toast
        setFormData({ name: '', email: '', message: '' });
        toast.success("Message Sent! We'll be in touch soon.");
    };

    return (
        <div className='py-12 md:py-16'>
            <h1 className='text-4xl font-bold text-center mb-10 text-gray-800'>
                Get in Touch With Our Team 
            </h1>
            
            <div className='flex flex-col md:flex-row gap-12 max-w-6xl mx-auto'>
                
                {/* ➡️ LEFT SIDE: Contact Form */}
                <div className='flex-1 p-6 border border-gray-200 rounded-lg shadow-md'>
                    <h2 className='text-2xl font-semibold mb-6 text-gray-700'>Send us a Message</h2>
                    
                    <form className='space-y-4' onSubmit={handleSubmit}>
                        <div>
                            <label htmlFor='name' className='block text-sm font-medium text-gray-700'>Name</label>
                            <input
                                type='text'
                                name='name'
                                id='name'
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className='mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#00A95F] focus:border-[#00A95F] sm:text-sm'
                                placeholder='Your Full Name'
                            />
                        </div>
                        <div>
                            <label htmlFor='email' className='block text-sm font-medium text-gray-700'>Email</label>
                            <input
                                type='email'
                                name='email'
                                id='email'
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className='mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#00A95F] focus:border-[#00A95F] sm:text-sm'
                                placeholder='you@example.com'
                            />
                        </div>
                        <div>
                            <label htmlFor='message' className='block text-sm font-medium text-gray-700'>Message</label>
                            <textarea
                                name='message'
                                id='message'
                                rows='4'
                                required
                                value={formData.message}
                                onChange={handleChange}
                                className='mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-[#00A95F] focus:border-[#00A95F] sm:text-sm'
                                placeholder='Your question or feedback...'
                            ></textarea>
                        </div>
                        
                        <button
                            type='submit'
                            className='w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#00A95F] hover:bg-[#00894C] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00A95F] transition duration-150'
                        >
                            Submit Message
                        </button>
                    </form>
                </div>

                {/* ⬅️ RIGHT SIDE: Details and Map */}
                <div className='flex-1 space-y-8 p-6'>
                    
                    {/* Store Details */}
                    <div className='space-y-4'>
                        <h2 className='text-2xl font-semibold text-gray-700'>Our Details</h2>
                        <div className='flex items-start gap-4'>
                           <FaAddressBook size={20} className='text-[#00A95F]' />
                            <p className='text-gray-600'>
                                Isb <br />
                                Isb, <br />
                                Ism
                            </p>
                        </div>
                        <div className='flex items-start gap-4'>
                         <FaSquarePhone size={20} className='text-[#00A95F]'/>


                            <p className='text-gray-600'>03481987000</p>
                        </div>
                        <div className='flex items-start gap-4'>
                           <TfiEmail size={20} className='text-[#00A95F]' />

                            <p className='text-[#00A95F]'>support@example</p>
                        </div>
                    </div>

                    {/* Simple Embedded Map Placeholder */}
                    <div>
                        <h2 className='text-2xl font-semibold text-gray-700 mb-4'>Find Us</h2>
                        <div className='w-full h-64 bg-gray-200 border border-gray-300 rounded-lg flex items-center justify-center overflow-hidden'>
                          <img src={assets.team} alt="" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Contact;