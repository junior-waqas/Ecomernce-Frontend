import React from 'react';
import { assets } from '../assets/assets';

const About = () => {
  return (
    <div className='py-12 md:py-20'>
      
      {/* --- HERO SECTION: Mission Statement --- */}
      <section className='text-center mb-16'>
        <h1 className='text-5xl font-extrabold text-[#00A95F] mb-4'>
          Our Commitment to Freshness
        </h1>
        <p className='text-xl text-gray-600 max-w-3xl mx-auto'>
          We believe everyone deserves easy access to the highest quality, farm-fresh groceries. 
          That's why we bring the market to your doorstep, seven days a week.
        </p>
      </section>

      {/* --- STORY SECTION: Two-Column Layout --- */}
      <section className='max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12 mb-20'>
        
        {/* Left Side: Text Content */}
        <div className='md:w-1/2 space-y-6'>
          <h2 className='text-3xl font-bold text-gray-800 border-l-4 border-[#00A95F] pl-4'>
            The Story Behind the Basket
          </h2>
          <p className='text-gray-600 leading-relaxed'>
            Founded in 2023 by a small team of food enthusiasts, our company started with a simple idea: 
            cut out the middlemen and deliver produce at its **peak flavor** directly from trusted local farms. 
            We started with just a handful of suppliers and have grown into a reliable online market, 
            but our dedication to **quality and ethical sourcing** remains our number one priority.
          </p>
          <p className='text-gray-600 leading-relaxed'>
            Every item, from fresh berries to artisan bread, is **hand-selected** and packaged with care. 
            We are more than just a delivery service; we are a partner in your healthy, home-cooked meals.
          </p>
        </div>
        
        {/* Right Side: Image Placeholder */}
        <div className='sm:w-[80%]  md:w-1/2'>
          <div className='w-full h-80 bg-gray-200 rounded-lg shadow-xl overflow-hidden'>
           <img src={assets.team} alt="" />
          </div>
        </div>
      </section>

      {/* --- VALUES SECTION: Commitment Grid --- */}
      <section className='bg-gray-50 py-16 rounded-lg'>
        <div className='max-w-5xl mx-auto'>
          <h2 className='text-3xl font-bold text-center text-gray-800 mb-12'>
            Our Core Values
          </h2>
          
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8 px-4'>
            
            {/* Value 1: Quality */}
            <div className='text-center p-6 bg-white rounded-lg shadow-md border-t-4 border-[#00A95F]'>
              <h3 className='text-xl font-semibold text-gray-800 mb-2'>Uncompromising Quality</h3>
              <p className='text-gray-600 text-sm'>
                We guarantee that every product meets the highest standards of freshness and taste. We never compromise on what we deliver.
              </p>
            </div>
            
            {/* Value 2: Sustainability */}
            <div className='text-center p-6 bg-white rounded-lg shadow-md border-t-4 border-[#00A95F]'>
              <h3 className='text-xl font-semibold text-gray-800 mb-2'>Sustainable Sourcing</h3>
              <p className='text-gray-600 text-sm'>
                We partner with local farmers and suppliers who prioritize environmental health and ethical labor practices.
              </p>
            </div>
            
            {/* Value 3: Community */}
            <div className='text-center p-6 bg-white rounded-lg shadow-md border-t-4 border-[#00A95F]'>
              <h3 className='text-xl font-semibold text-gray-800 mb-2'>Customer Focus</h3>
              <p className='text-gray-600 text-sm'>
                Your satisfaction is our goal. We ensure seamless ordering, reliable delivery, and responsive support every time.
              </p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}

export default About;