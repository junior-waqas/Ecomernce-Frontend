import React from 'react'
import useShopStore from '../context/ShopContext'
import { useState, useEffect } from 'react'
import { FiEye } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { IoCloseCircleOutline } from "react-icons/io5"

function ProductModal({ id }) {
    const products = useShopStore((state) => state.products)
    const [productData, setProductData] = useState(null)
    const [image, setImage] = useState("")
    const currency = useShopStore((state) => state.currency)
    const addToCart = useShopStore((state) => state.addToCart)

    const addToCartHandler = () => {
        addToCart(id, "")
        toast.success(`Added ${productData?.name} to cart!`);
    }

    const fetchProductData = async () => {
        products.map((item) => {
            if (item._id === id) {
                setProductData(item)
                setImage(item.image?.[0] || "")
                return null
            }
        })
    }

    useEffect(() => {
        fetchProductData()
    }, [id, products])

    const modalId = `my_modal_${id}`

    return (
        <div>
            {/* Eye button to open modal */}
            <button
                className="absolute top-8 right-8 border border-white/30 rounded p-1 "
                onClick={() => document.getElementById(modalId)?.showModal()}
            >
                <FiEye className='transition duration-500 hover:scale-125 text-gray-700' size={20} />
            </button>

            <dialog id={modalId} className="modal modal-bottom sm:modal-middle">
                <div className="modal-box max-w-4xl relative flex flex-col sm:flex-row justify-between gap-6 p-8 rounded-xl shadow-2xl">

                    {/* Left side - Images */}
                    <div className='flex flex-col w-full sm:w-[40%]'>
                        {/* Main product image */}
                        <div className='w-full h-[400px] rounded-xl shadow-lg mb-4 overflow-hidden'>
                            {image && (
                                <img
                                    className="w-full h-full object-contain"
                                    src={image}
                                    alt={productData?.name || "Product image"}
                                />
                            )}
                        </div>
                        {/* Thumbnail gallery */}
                        <div className='w-full flex flex-row overflow-x-auto mt-3 gap-2'>
                            {productData?.image?.map((item, index) => (
                                <img
                                    key={index}
                                    src={item}
                                    className={`w-16 h-16 object-contain cursor-pointer rounded-lg transition-transform transform hover:scale-110
                                        ${image === item ? "border-2 border-green-600 shadow-md" : ""}`}
                                    onClick={() => setImage(item)}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Right side - Product info */}
                    <div className='flex flex-col w-full sm:w-[55%] gap-4'>
                        <Link className='text-2xl sm:text-3xl font-bold link no-underline antialiased text-gray-900' to={`/product/${id}`}>
                            {productData?.name}
                        </Link>

                        {/* Rating section - unchanged */}
                        <div className="rating">
                            <div className="mask mask-star bg-orange-500" aria-label="1 star"></div>
                            <div className="mask mask-star bg-orange-500" aria-label="2 star"></div>
                            <div className="mask mask-star bg-orange-500" aria-label="3 star" ></div>
                            <div className="mask mask-star bg-orange-500" aria-label="4 star" aria-current="true"></div>
                            <div className="mask mask-star bg-orange-500" aria-label="5 star"></div>
                        </div>

                        <p className='text-2xl font-bold text-green-600'>{currency} {productData?.price}</p>
                        <p className='text-gray-700 leading-relaxed'>{productData?.description}</p>

                        <button
                            onClick={addToCartHandler}
                            className='w-full sm:w-[60%] py-3 bg-green-600 text-white font-semibold rounded-full shadow-lg 
                                       hover:bg-green-700 transition transform hover:scale-105'
                        >
                            Add To Cart
                        </button>

                        <p className='text-sm text-gray-500'>SKU: lorem Ipsum</p>
                        <p className='text-sm text-gray-500'>{`Category: ${productData?.category}`}</p>
                    </div>

                    {/* Close button - logic untouched */}
                    <div className="modal-action absolute top-[-10px] right-3 ">
                        <form method="dialog">
                            <button className="bg-transparent text-red-600 hover:text-red-700 transition transform hover:scale-120 hover:text-lg hover:shadow-lg rounded-full">
                                <IoCloseCircleOutline size={30} />
                            </button>
                        </form>
                    </div>

                </div>
            </dialog>
        </div>
    )
}

export default ProductModal
