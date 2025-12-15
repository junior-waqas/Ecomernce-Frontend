import React from 'react';
import { assets } from '../assets/assets';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { FaFacebook } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";

const Footer = () => {
    const location = useLocation();
    const navigate = useNavigate() 
    // Define brand colors
    const DARK_GREEN = '#154641';
    const VIBRANT_GREEN = '#00A95F';
    const LIGHT_TEXT = '#D1D5DB'; // Gray-300

    // Hide for login and signup pages
    if (location.pathname === '/login' || location.pathname === '/signup') {
        return null;
    }

    return (
        <footer className='w-full' style={{ backgroundColor: DARK_GREEN }}>

            <div className='max-w-7xl mx-auto  px-4 sm:px-6 lg:px-8 pt-16 pb-6 text-white'>

                {/* Main Content Grid */}
                <div className='grid grid-cols-1  md:grid-cols-2 lg:grid-cols-[4fr_2fr_2fr_2fr] gap-12 text-sm'>

                    {/* 1. Company/About Section */}
                    <div>
                        <Link to="/">
                            <p className='text-4xl font-bold mb-5'>Markera</p>
                        </Link>
                        <p className='w-full lg:w-3/4 text-base' style={{ color: LIGHT_TEXT }}>
                            Your reliable partner for fresh groceries delivered quickly. We are committed to quality, speed, and exceptional customer service.
                        </p>

                        {/* Social Media Icons (Placeholders) */}
                        <div className='flex gap-4 mt-6'>
                            <FaFacebook size={30} />
                            <FaWhatsapp size={30} />

                        </div>
                    </div>


                    {/* 2. COMPANY Links */}
                    <div >
                        <p className='text-lg font-bold mb-5 ' style={{ color: VIBRANT_GREEN }}>COMPANY</p>
                        <ul className='flex flex-col gap-2' style={{ color: LIGHT_TEXT }}>
                            <li className='hover:text-white transition duration-150 cursor-pointer' onClick={() => navigate('/')}>Home</li>
                            <li className='hover:text-white transition duration-150 cursor-pointer' onClick={() => navigate('/about')}>About Us</li>
                            <li className='hover:text-white transition duration-150 cursor-pointer'>Delivery</li>
                            <li className='hover:text-white transition duration-150 cursor-pointer'>Privacy Policy</li>
                        </ul>
                    </div>

                    {/* 3. GET IN TOUCH */}
                    <div>
                        <p className='text-lg font-bold mb-5 ' style={{ color: VIBRANT_GREEN }}>GET IN TOUCH</p>
                        <ul className='flex flex-col gap-2' style={{ color: LIGHT_TEXT }}>
                            <li className='hover:text-white transition duration-150'>+92 111 111 111</li>
                            <li className='hover:text-white transition duration-150'>support@markera.com</li>
                            <li className='hover:text-white transition duration-150'>Careers</li>
                        </ul>
                    </div>


                    <div className="hidden lg:block">
                        <p className='text-lg font-bold mb-5 ' style={{ color: VIBRANT_GREEN }}>NEWSLETTER</p>
                        <p className='mb-3 text-base' style={{ color: LIGHT_TEXT }}>Stay up-to-date with our latest offers.</p>
                
                        <div className='flex'>
                            <input
                                type="email"
                                placeholder='Your email'
                                className='px-4 py-2 rounded-l-md bg-white text-gray-800 focus:outline-none'
                            />
                            <button
                                className='px-4 py-2 rounded-r-md font-semibold text-white'
                                style={{ backgroundColor: VIBRANT_GREEN }}
                            >
                                Subscribe
                            </button>
                        </div>
                    </div>
                </div>

                {/* Footer Divider and Copyright */}
                <div className='mt-16'>
                    <hr className="opacity-30 border-gray-400" />
                    <p className='py-5 text-sm text-center' style={{ color: LIGHT_TEXT }}>
                        &copy; {new Date().getFullYear()} Markera.com - All rights reserved.
                    </p>
                </div>

            </div>
        </footer>
    );
}

export default Footer;