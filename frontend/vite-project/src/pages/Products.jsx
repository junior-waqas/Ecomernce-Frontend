import React, { useEffect, useState } from 'react'
import useShopStore from '../context/ShopContext'
import { assets } from '../assets/assets'
import Title from '../components/Title'
import ProductItem from '../components/ProductItem'
import { useFetcher } from 'react-router-dom'

const Products = () => {
  // getting products from store 
  const products = useShopStore((state) => state.products)
  const [showFilter, setShowFilter] = useState(false)
  const [filterProducts, setFilterProducts] = useState([])
  const [category, setCategory] = useState([])
  const [subCategory, setSubCategory] = useState([])
  const [sortType, setSortType] = useState('relevent')

  const toggleCategory = (event) => {
    const selectedCategory = event.target.value
    const isChecked = event.target.checked

    if (isChecked) {
      setCategory(prev => [...prev, selectedCategory])
    } else {
      //  upon uncheck
      setCategory(prev => prev.filter(c => c !== selectedCategory))
    }
  }
  const toggleSubCategory = (event) => {
    const selectedSubCategory = event.target.value
    const isChecked = event.target.checked

    if (isChecked) {
      setSubCategory(prev => [...prev, selectedSubCategory])
    } else {
      //  upon uncheck
      setSubCategory(prev => prev.filter(c => c !== selectedSubCategory))
    }
  }

  const sortProduct = () => {
    let FpCopy = filterProducts.slice()
    switch (sortType) {
      case 'low-high':
        setFilterProducts(FpCopy.sort((a, b) => (a.price - b.price)))
        break
      case 'high-low':
        setFilterProducts(FpCopy.sort((a, b) => (b.price - a.price)))
        break
      default:

    }
  }
  // category and sub category use effect
  useEffect(() => {
    // Start with ALL products
    let currentFilteredList = products;

    // --- 1. Apply Category Filter ---
    if (category.length > 0) {
      currentFilteredList = currentFilteredList.filter(product =>
        category.includes(product.category)
      );
    }

    // --- 2. Apply SubCategory Filter (Chained) ---
    if (subCategory.length > 0) {
      currentFilteredList = currentFilteredList.filter(product =>
        subCategory.includes(product.subCategory)
      );
    }
    
  

    //default 
    setFilterProducts(currentFilteredList);

    // Depend on both filtering arrays and the source data
  }, [category, subCategory, products]);

  //  filter use effect 
  useEffect(() => {
    sortProduct()
  }, [sortType])

  return (
    <div className='flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 bg-[#F4F6F6] px-4 sm:px-[3vw] md:px-[3vw] lg:px-[5vw]  '>
      {/* left side filter options  */}
      <div className='w-50 '>
        <button onClick={() => setShowFilter(!showFilter)} className='my-2 text-xl flex items-center cursor-pointer gap-2'>FILTERS
          <img className={`h-3 sm:hidden ${showFilter ? 'rotate-90' : ""}`} src={assets.dropdown_icon} alt="" />
        </button>

        {/* Category Filter */}
        <div className={`border border-gray-300 pl-5 py-3 my-5 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium '>CATEGORIES</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700 '>
            <p className='flex gap-2 '>
              <input onClick={toggleCategory} type="checkbox" className='w-3' value={'Men'} /> Men
            </p>
            <p className='flex gap-2 '>
              <input onClick={toggleCategory} type="checkbox" className='w-3' value={'Women'} /> Women
            </p>
            <p className='flex gap-2 '>
              <input onClick={toggleCategory} type="checkbox" className='w-3' value={'Kids'} /> Kids
            </p>
          </div>

        </div>

        {/*Sub Category Filter */}
        <div className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? '' : 'hidden'} sm:block`}>
          <p className='mb-3 text-sm font-medium '>Type</p>
          <div className='flex flex-col gap-2 text-sm font-light text-gray-700 '>
            <p className='flex gap-2 '>
              <input type="checkbox" className='w-3' value={'Topwear'} onChange={toggleSubCategory} /> Topwear
            </p>
            <p className='flex gap-2 '>
              <input type="checkbox" className='w-3' value={'Bottomwear'} onChange={toggleSubCategory} /> Bottomwear
            </p>
            <p className='flex gap-2 '>
              <input type="checkbox" className='w-3' value={'Winterwear'} onChange={toggleSubCategory} /> Winterwear
            </p>
          </div>

        </div>

      </div>
      {/* Right side */}
      <div className='flex-1'>
        {/* top bar for some text and sorting full width */}
        <div className='flex justify-between text-base sm:text-2xl mb-4'>
          <Title text1={'All'} text2={"PRODUCTS"} />
          {/* Product sorting  */}
          <select onChange={(e) => setSortType(e.target.value)} className='border-2 border-gray-300 text-sm px-2'>
            <option value="relevent">Sort by : Relavent</option>
            <option value="low-high">Sort by : Low to High</option>
            <option value="high-low">Sort by : Hight to Low</option>
          </select>
        </div>
        {/* Map products */}
        <div className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4  gap-4 gap-y-6'>
          {
            filterProducts.map((product, index) => (
              <ProductItem key={index} name={product.name} id={product._id} price={product.price} image={product.image} />
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default Products
