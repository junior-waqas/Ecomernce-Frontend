import React from 'react';
import { Link } from 'react-router-dom';
import { assets } from '../assets/assets.js';

const EmptyCart = () => {
  return (
    <div className='flex flex-col items-center justify-center py-20 min-h-[50vh] text-center'>
      
      {/* need to put proper cart imag */}
      <div className='w-40 mb-7'>
        <img className='w-full'  src={assets.empty_cart} alt="" />
      </div>
      
      {/* Main Message */}
      <h2 className='text-3xl font-bold text-gray-800 mb-3'>
        Your Cart is Empty!
      </h2>
      
      {/* Subtext and Encouragement */}
      <p className='text-lg text-gray-600 mb-8 max-w-md'>
        Time to fill up your basket with fresh, delicious groceries. Start exploring our daily harvest and seasonal picks.
      </p>
      
      {/* Call to Action Button */}
      <Link to="/" className=''>
        <button
          className='py-3 px-8 border border-transparent rounded-md shadow-lg text-md font-semibold text-white bg-[#00A95F] hover:bg-[#00894C] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#00A95F] transition duration-150'
        >
          Start Shopping Now
        </button>
      </Link>
    </div>
  );
};

export default EmptyCart;