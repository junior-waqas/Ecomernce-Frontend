import React, { useContext, useEffect, useState } from 'react'

import useShopStore from '../context/ShopContext'
import Title from './Title'
import ProductItem from './ProductItem'

const LatestCollection = () => {
    const products = useShopStore((state) => state.products)
    const [latestProducts, setLatestProducts] = useState([])
    

    // use effect to load latest products
    useEffect(()=>{
        setLatestProducts(products.slice(0,10))
        
    },[])
    return (
        <div className='my-10'>
            {/* latest collection  */}
            <div className='text-center py-8 text-3xl'>
                <Title text1={"Emphasizing Discovery "} text2={"& Newness"}></Title>
                <p className="W-3/4 m-auto text-xs sm:text-sm md:text-base text-gray-600">
                    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Cupiditate repellendus itaque iste culpa nihil omnis perferendis saepe, doloremque placeat nostrum error quidem aspernatur cum enim repudiandae porro, natus, rem mollitia.
                </p>
            </div>

            {/* displaying 10 products  */}
            <div className=' grid grid-cols-2 sm:gid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 '>
                {latestProducts.map((product, index)=>{
            
                  return(
                      <ProductItem
                    key={index}
                    id={product._id}
                    image={product.image}
                    name={product.name}
                    price={product.price}
                    />
                  )
                })}
            </div>
        </div>
    )
}

export default LatestCollection
