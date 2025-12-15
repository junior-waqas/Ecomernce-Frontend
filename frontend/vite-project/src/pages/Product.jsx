import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import useShopStore from '../context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';

const Product = () => {
    // Brand Colors
    const VIBRANT_GREEN = '#00A95F';
    const DARK_TEXT = '#1F2937';

    const { productId } = useParams();
    const products = useShopStore((state) => state.products);
    const currency = useShopStore((state) => state.currency);
    const addToCart = useShopStore((state) => state.addToCart);

    const [productData, setProductData] = useState(null); 
    const [mainImage, setMainImage] = useState("");
    const [selectedTab, setSelectedTab] = useState('description');
    
    // NOTE: size, selectedSize, and sizeError states have been removed.

    // --- LOGIC ---

    // Optimized data fetching
    useEffect(() => {
        const product = products.find(item => item._id === productId);
        if (product) {
            setProductData(product);
            setMainImage(product.image[0]);
            // No size state to reset
        }
    }, [productId, products]);

    // Handle Add to Cart (No size validation needed)
    const handleAddToCart = () => {
        addToCart(productData._id); 
    }

    // --- RENDER ---

    if (!productData) {
        return <div className='py-20 text-center text-xl text-gray-500'>Loading product details...</div>;
    }

    return (
        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition ease-in duration-500'>

            {/* MAIN CONTENT: Image and Info */}
            <div className='flex flex-col lg:flex-row gap-10 md:gap-16'>

                {/* ⬅️ LEFT SIDE: Product Images */}
                <div className='lg:w-1/2 flex flex-col-reverse sm:flex-row gap-4'>

                    {/* 🎨 THUMBNAIL GALLERY */}
                    <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-hidden w-full sm:w-[15%] gap-2'>
                        {productData.image.map((item, index) => (
                            <img
                                className={`w-16 h-16 sm:w-full sm:h-auto object-cover cursor-pointer border-2 transition duration-200 ${item === mainImage ? 'border-gray-800' : 'border-gray-200 hover:border-gray-400'}`}
                                src={item}
                                key={index}
                                alt={`Product view ${index + 1}`}
                                onClick={() => setMainImage(item)}
                            />
                        ))}
                    </div>

                    {/* 🖼️ MAIN IMAGE */}
                    <div className='w-full sm:flex-1 bg-gray-100 flex items-center justify-center rounded-lg overflow-hidden'>
                        <img
                            className='w-full h-full max-h-[500px] object-contain'
                            src={mainImage}
                            alt={productData.name}
                        />
                    </div>
                </div>

                {/* ➡️ RIGHT SIDE: Product Details/Info Section */}
                <div className='lg:w-1/2 pt-4'>
                    <h1 className='font-extrabold text-3xl md:text-4xl' style={{ color: DARK_TEXT }}>{productData.name}</h1>
                    
                    {/* Rating Section */}
                    <div className='flex items-center gap-1 mt-3'>
                        {[...Array(5)].map((_, i) => (
                            <img 
                                key={i}
                                src={i < 4 ? assets.star_icon : assets.star_dull_icon} // Assuming 4/5 stars
                                alt="Rating" 
                                className="w-4 h-4"
                            />
                        ))}
                        <p className='ml-2 text-sm text-gray-500'>(122 Reviews)</p>
                    </div>
                    
                    {/* Price */}
                    <p className='mt-6 text-4xl font-bold' style={{ color: DARK_TEXT }}>{currency} {productData.price}</p>
                    
                    <p className='mt-6 text-gray-600 leading-relaxed md:w-5/6'>{productData.description}</p>
                    
                    {/* SIZE SELECTION SECTION REMOVED HERE */}

                    {/* Add to Cart Button */}
                    <button 
                        onClick={handleAddToCart} 
                        className={`mt-8 text-white px-10 py-4 text-base font-semibold rounded-lg transition duration-300 transform active:scale-95 hover:shadow-lg`}
                        style={{ backgroundColor: VIBRANT_GREEN }}
                    >
                        ADD TO CART
                    </button>
                    
                    {/* Additional Info / Policy */}
                    <hr className='mt-8 mb-6 border-gray-200'></hr>
                    <div className='text-sm text-gray-500 flex flex-col gap-2'>
                        <p>
                            <span className='font-medium text-gray-700'>Category:</span> {productData.category}
                        </p>
                        <p>
                            <span className='font-medium text-gray-700'>Guaranteed:</span> 100% Original Product.
                        </p>
                        <p>
                            <span className='font-medium text-gray-700'>Delivery:</span> Cash on delivery is available.
                        </p>
                        <p>
                            <span className='font-medium text-gray-700'>Policy:</span> Easy return and Exchange within 7 days.
                        </p>
                    </div>
                </div>
            </div>

            {/* --- Description and Review Section --- */}
            <div className='mt-24'>
                {/* Tab Buttons */}
                <div className='flex border-b border-gray-300'>
                    <button 
                        onClick={() => setSelectedTab('description')} 
                        className={`px-8 py-3 text-base font-semibold transition duration-200 
                            ${selectedTab === 'description' 
                                ? `border-b-4 border-gray-800 text-gray-800` 
                                : `text-gray-500 hover:text-gray-700`
                            }`}
                    >
                        Description
                    </button>
                    <button 
                        onClick={() => setSelectedTab('reviews')} 
                        className={`px-8 py-3 text-base font-semibold transition duration-200 
                            ${selectedTab === 'reviews' 
                                ? `border-b-4 border-gray-800 text-gray-800` 
                                : `text-gray-500 hover:text-gray-700`
                            }`}
                    >
                        Reviews (40)
                    </button>
                </div>

                {/* Tab Content */}
                <div className='pt-8 pb-12 text-sm text-gray-600 leading-relaxed bg-white'>
                    {selectedTab === 'description' && (
                        <div className='flex flex-col gap-4'>
                            <p>{productData.description}</p>
                            <p>This product is made with premium, sustainable materials designed for long-lasting comfort and performance. It's the perfect addition to your daily routine.</p>
                        </div>
                    )}
                    {selectedTab === 'reviews' && (
                        <div>
                       
                            {/* Example Review */}
                            <div className='mt-4 p-4 border rounded-lg bg-gray-50'>
                                <p className='font-bold'>Junior</p>
                                <p className='text-xs text-gray-400 mb-2'>Nov 10, 2025</p>
                                <p>Great quality and fast delivery! Highly recommend this item.</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Related Products */}
            <RelatedProducts category={productData.category} subCategory={productData.subCategory}/>
            
        </div>
    );
};

export default Product;