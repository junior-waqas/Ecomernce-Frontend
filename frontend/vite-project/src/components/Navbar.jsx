import React, { useState } from 'react';
import { assets } from '../assets/assets';
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import useShopStore from '../context/ShopContext';
import { CgProfile } from "react-icons/cg";
import { PiShoppingCartDuotone } from "react-icons/pi";

// Tailwind Color for the Dark Green Bar: #154641 (Estimated)

const Navbar = () => {
    const navigate = useNavigate();
    const isLoggedIn = useShopStore((state) => state.isLoggedIn);
    const [visible, setVisible] = useState(false);
    const location = useLocation();
    const setShowSearch = useShopStore((state) => state.setShowSearch);
    const totalCount = useShopStore((state) => state.getCartCount(state));


    // Helper function to apply active link styles 
    const getLinkClasses = (path) => {
        const baseClasses = "flex flex-col items-center transition-colors duration-200";
        const isActive = location.pathname === path;

        return {
            className: baseClasses,
            style: {
                color: isActive ? '#00A95F' : '#333333'
            }
        };
    };

    // exception paths
    if (location.pathname === '/login' || location.pathname === '/signup') {
        return null;
    }

    return (
        <header className='w-full shadow-lg'>
            {/* logo, seawrch and cart */}
            <div className='bg-[#154641] px-4 sm:px-8 py-3 w-full'>
                <div className='flex items-center justify-between w-full max-w-7xl mx-auto'>

                  {/* mobile screen ham */}
                    <div className='flex items-center gap-2 sm:gap-4'>
                        <img
                            onClick={() => setVisible(true)}
                            src={assets.menu_icon}
                            alt="Menu"
                            className='w-6 h-6 cursor-pointer invert md:hidden' // Hide on large screens where links are visible
                        />

                       {/* logo */}
                        <Link to="/" className='flex items-center gap-1 sm:gap-2'>
                            <img
                                src={assets.cart_icon}
                                className='w-6 h-6 sm:w-7 sm:h-7'
                                alt="Cart Icon"
                                style={{ filter: 'brightness(0) saturate(100%) invert(43%) sepia(85%) saturate(461%) hue-rotate(113deg) brightness(97%) contrast(101%)' }}
                            />
                            <span className='text-white text-xl sm:text-2xl font-bold'>Markera</span>
                        </Link>
                    </div>

                   {/* search bar */}
                    <div className='flex-1 mx-4 max-w-lg hidden sm:flex'>
                        <div className='relative flex items-center w-full bg-white rounded-full h-12'>
                            <input
                                type="text"
                                placeholder="Search for Grocery, Stores, Vegetable or Meat"
                                className='flex-1 h-full px-5 pr-12 text-gray-700 rounded-full focus:outline-none'
                            />
                            <img
                                src={assets.search_icon}
                                alt="Search"
                                className='absolute right-4 w-5 h-5 cursor-pointer text-gray-500'
                                onClick={() => location === "/collection" ? setShowSearch(true) : navigate("/products")}
                            />
                        </div>
                    </div>

                   {/* card and profile */}
                    <div className='flex items-center gap-4 sm:gap-6'>
                        
                        {/* Cart Icon  */}
                        <Link to="/cart" className='relative'>
                            <PiShoppingCartDuotone size={30} className='cursor-pointer text-white'/>
                            {totalCount > 0 && (
                                <p
                                    className='absolute right-[-5px] top-[-5px] w-5 h-5 flex items-center justify-center text-white rounded-full text-xs font-bold'
                                    style={{ backgroundColor: '#E44933' }}
                                >
                                    {totalCount}
                                </p>
                            )}
                        </Link>

                        {/* Profile Picture  */}
                        <div className='group relative'>
                          <CgProfile size={30} className='cursor-pointer text-white'/>

                            {/* Dropdown content - Shown on hover (group-hover:block) */}
                            <div className='group-hover:block hidden absolute drop-down-menu right-0 pt-4 z-50'>
                                <div className='flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-500 rounded border border-gray-200 shadow-md'>
                                    <button className='cursor-pointer hover:text-black'>My Profile</button>
                                    <button className='cursor-pointer hover:text-black'>Orders</button>
                                    <button
                                        className='cursor-pointer hover:text-black'
                                        onClick={() => navigate("/login")}
                                    >
                                        {isLoggedIn ? "Logout" : "Login"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ⚪ ROW 2: WHITE NAVIGATION BAR (Focus: Links) */}
            <div className='hidden md:flex bg-[#F4F6F6]  shadow-md border-b border-gray-100'>
                <ul className='flex gap-8 text-md font-medium  w-full max-w-7xl mx-auto px-8 py-3'>
                    {['/', '/products', '/about', '/contact'].map((path) => (
                        <NavLink
                            key={path}
                            to={path}
                            {...getLinkClasses(path)}
                        >
                            <p className='hover:text-[#01b075]'>
                                {path === '/' ? 'HOME' : path.substring(1).toUpperCase()}
                            </p>
                            {/* Active Link Underline */}
                            {location.pathname === path && (
                                <hr style={{ width: '100%', border: 'none', height: '2px', backgroundColor: '#01b075' }} className="mt-1" />
                            )}
                        </NavLink>
                    ))}
                </ul>
            </div>


            {/* 📱 Mobile Sidebar */}
            <div className={`fixed top-0 right-0 h-full overflow-hidden bg-white transition-all z-50 ${visible ? "w-full sm:w-64" : "w-0"}`}>
                <div className='flex flex-col text-gray-600'>
                    <div onClick={() => setVisible(false)} className=' flex items-center gap-4 p-3 cursor-pointer border-b'>
                        <img className='h-4 rotate-180' src={assets.dropdown_icon} alt="Back" />
                        <p>Back</p>
                    </div>
                    {/* Mobile NavLinks for accessibility */}
                    <Link onClick={() => setVisible(false)} className="py-3 pl-6 border-b border-gray-400" to="/">Home</Link>
                    <Link onClick={() => setVisible(false)} className="py-3 pl-6 border-b border-gray-400" to="/products">PRODUCTS</Link>
                    <Link onClick={() => setVisible(false)} className="py-3 pl-6 border-b border-gray-400" to="/about">ABOUT</Link>
                    <Link onClick={() => setVisible(false)} className="py-3 pl-6 border-b border-gray-400" to="/contact">CONTACT</Link>
                </div>
            </div>
        </header >
    );
};

export default Navbar;