import React from 'react';
import { assets } from '../assets/assets';

const OurPolicy = () => {
  // Define custom colors for easy reference
  const VIBRANT_GREEN = '#00A95F'; // Used for icons
  const DARK_TEXT = '#333333'; // Dark text for titles
  const LIGHT_TEXT = '#6b7280'; // Gray for descriptions

  const PolicyItem = ({ iconSrc, title, description }) => (
    <div className='flex flex-col items-center p-6 sm:p-4 md:p-8 bg-white rounded-xl shadow-lg transition duration-300 hover:shadow-xl hover:-translate-y-1'>
      
      {/* Icon with Green Circle Background */}
      <div 
        className='w-16 h-16 rounded-full flex items-center justify-center mb-4 md:mb-5'
        style={{ backgroundColor: VIBRANT_GREEN + '1A' }} // Light green shade for background
      >
        <img 
          src={iconSrc} 
          className='w-8 h-8' 
          alt={title} 
          // Custom filter to color the icon green (assuming icons are originally black/gray)
          style={{ filter: 'brightness(0) saturate(100%) invert(35%) sepia(80%) saturate(800%) hue-rotate(120deg) brightness(85%) contrast(100%)' }}
        />
      </div>
      
      {/* Title */}
      <p 
        className='font-bold text-lg md:text-xl mb-1' 
        style={{ color: DARK_TEXT }}
      >
        {title}
      </p>
      
      {/* Description */}
      <p 
        className='text-sm text-center' 
        style={{ color: LIGHT_TEXT }}
      >
        {description}
      </p>
    </div>
  );

  return (
    <div className='bg-gray-50 py-12 md:py-20'>
      
      {/* Section Title */}
      <h2 
        className='text-2xl sm:text-3xl md:text-4xl font-extrabold text-center mb-10 md:mb-16'
        style={{ color: DARK_TEXT }}
      >
        Why Choose Markera?
      </h2>

      {/* Policy Grid */}
      <div className='max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10'>
        
        <PolicyItem
          iconSrc={assets.exchange_icon}
          title="Easy Exchange"
          description="We offer hassle-free exchange and size swap policies."
        />
        
        <PolicyItem
          iconSrc={assets.quality_icon}
          title="7-Day Return Policy"
          description="Enjoy peace of mind with our 7 days free return policy."
        />
        
        <PolicyItem
          iconSrc={assets.support_img}
          title="Best Customer Support"
          description="Our dedicated team provides 24/7 customer support."
        />
        
      </div>
    </div>
  );
}

export default OurPolicy;