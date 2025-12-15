import React from 'react'
import useShopStore from '../context/ShopContext'
import Title from '../components/Title'
import Product from './Product'
const Orders = () => {

  const products = useShopStore((store) => store.products)
  const currency = useShopStore((store) => store.currency)
  return (
    <div className='border-t pt-16 '>
      <div className='text-2xl '>
        <Title text1={'My'} text2={"ORDERS"} />
      </div>
      <div className=''>
        {
          products.slice(1, 4).map((Product, index) => (
            <div key={index} className='py-4 border-t border-b text-gray-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4'>
            </div>
          ))
        }
      </div>
    </div>
  )
}

export default Orders
