import React, { useEffect, useState } from 'react'
import useShopStore from '../context/ShopContext'
import ProductItem from './ProductItem'
import Title from './Title'
const RelatedProducts = ({category, subCategory}) => {
  const products = useShopStore((state)=>state.products)
  const [related, setRelated] = useState([])

  useEffect(()=>{
    if(products.length > 0){
        let copyProducts = products.slice()
        copyProducts= copyProducts.filter((item)=>category===item.category)
        copyProducts = copyProducts.filter((item)=>subCategory==item.subCategory)
        console.log(copyProducts.slice(0,5))
        setRelated(copyProducts.slice(0,5))
    }
  },[products])
    return (
    <div className='my-24'>
        {/* HEDINGS  */}
        <div className='text-center text-3xl py-2 '>
            <Title text1={"RELATED"} text2 ={'PRODUCTS'}/>
        </div>
        
        {/* Product grid */}
        <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 gapy-y-6'>
        {
            related.map((item,index)=>(
                <ProductItem key={index} id={item._id} name={item.name} price={item.price} image={item.image}/>
            ))
        }
        </div>

      
    </div>
  )
}

export default RelatedProducts
