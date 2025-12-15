import React, { useContext, useEffect, useState } from 'react'

import useShopStore from '../context/ShopContext'
import Title from './Title'
import ProductItem from './ProductItem'

const BestSeller = () => {
    const products = useShopStore((state) => state.products)
    const categories = useShopStore((state) => state.catgories)
    const [currentProducts, setCurentProducts] = useState([])
    const [activeCategory, setActiveCategory] = useState('Men')
    // gettomg best seller products 
    useEffect(() => {
        setCurentProducts(products.filter((item) => (item.category === activeCategory)))
        console.log(currentProducts)
    }, [activeCategory, products])

    return (
        <div className='bg-[#F4F6F6] px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]  '>

            {/* top heading */}
            <div className='py-10 '>
                <div className='w-full flex justify-between items-center'>
                    <h1 className='text-[#154641] text-xl font-medium  sm:text-2xl md:3xl  lg:text-5xl'>Weekly best selling items </h1>
                    <a className='text-[#AA4424] hidden sm:block sm:text-2xl md:3xl font-medium cursor-pointer '>See more</a>
                </div>
            </div>
            {/* category section */}
            <div className='w-full flex gap-8 mb-16  flex-wrap'>
                {
                    categories?.map((item, index) => (
                        <div
                            key={index}
                            className={`
                                    px-10 py-2 rounded-full shadow-sm cursor-pointer select-none
                                    transition-all duration-300 ease-in-out
                                    ${item === activeCategory
                                    ? 'bg-[#154641] text-white shadow-md scale-105'
                                    : 'bg-white text-[#154641] hover:shadow-lg hover:-translate-y-1 hover:bg-gray-50'}
  `}
                            onClick={() => setActiveCategory(item)}
                        >
                            {item}
                        </div>


                    ))
                }
            </div>
            {/* Rendering the products of that category */}
            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
                {
                    currentProducts?.map((item, index) => (
                        <ProductItem key={index} name={item.name} id={item._id} price={item.price} image={item.image} />
                    ))
                }
            </div>


        </div>
    )
}

export default BestSeller
