import React, { useState } from 'react'
import useShopStore from '../context/ShopContext'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import ProductModal from './ProductModal';

const ProductItem = ({ id, image, name, price }) => {
  const addToCart = useShopStore((state) => state.addToCart)
  const currency = useShopStore((state) => state.currency)
  const [isProductHovered, setProductHovered] = useState(false)

  const addToCartHandler = () => {
    addToCart(id, "")
    toast.success(`Added ${name} to cart!`);
  }

  return (
    <div onMouseEnter={() => (setProductHovered(true))} onMouseLeave={() => (setProductHovered(false))} className="rounded-2xl px-4 py-4 shadow-xl relative border border-gray-200 
                    transition duration-300 ease-in-out hover:shadow-2xl hover:-translate-y-1 flex flex-col gap-5">

      {/* Product Link + Image */}
      <Link className="text-gray-700 cursor-pointer" to={`/product/${id}`}>
        <div className="overflow-hidden rounded-2xl">
          <img src={image[0]} alt={name} className="w-full h-auto object-cover" />
        </div>
        <p className="pt-3 pb-1 text-lg antialiased text-black font-medium truncate">{name}</p>
      </Link>

      {/* Price + Button */}
      <div className="flex flex-col justify-between items-center mt-auto gap-2 lg:flex-row ">
        <p className="text-xl text-center w-full  font-bold whitespace-nowrap">{currency} {price}</p>
        <button
          onClick={addToCartHandler}
          className="px-3 lg:px-2 lg:text-md w-full  py-3 bg-green-600 rounded-3xl text-white font-semibold  shadow-md
             hover:bg-green-700 transition duration-200"
        >
          Add To Cart
        </button>

      </div>

      <ProductModal id={id} />

    </div>
  )
}

export default ProductItem
