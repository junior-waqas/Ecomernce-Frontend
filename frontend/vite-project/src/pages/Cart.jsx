import React from 'react';
import useShopStore from '../context/ShopContext';
import Title from '../components/Title';
import { assets } from '../assets/assets';
import CartTotal from '../components/CartTotal';
import { useNavigate } from 'react-router-dom';
import EmptyCart from '../components/EmptyCart';

const Cart = () => {
  const products = useShopStore((store) => store.products);
  const currency = useShopStore((store) => store.currency);
  const cartItems = useShopStore((store) => store.cartItems);
  const updateQuantity = useShopStore((store) => store.updateQuantity);
  const getCartCount = useShopStore((store) => store.getCartCount);
  const navigate = useNavigate();

  // 🧾 Build cartData directly from store each render
  const cartData = Object.entries(cartItems).map(([itemId, quantity]) => {
    const product = products.find((p) => p._id === itemId);
    if (!product) return null;
    return {
      itemId,
      quantity,
      product,
      subtotal: product.price * quantity,
    };
  }).filter(Boolean);

  // 🕳️ Empty cart fallback
  if (getCartCount === 0) {
    console.log(getCartCount)
    return <EmptyCart />;
  }

  const VIBRANT_GREEN = '#00A95F';
  const DARK_TEXT = '#1F2937';

  const CartItem = ({ item }) => {
    const { product, quantity } = item;

    const handleQuantityChange = (e) => {
      const val = Number(e.target.value);
      if (!val || val < 1) return;
      updateQuantity(item.itemId, val);
    };

    const handleRemove = () => {
      updateQuantity(item.itemId, 0);
    };

    return (
      <div className='py-4 border-b border-gray-200 text-sm md:text-base text-gray-700 grid grid-cols-[2fr_1fr_1fr_0.5fr] items-center gap-4'>
        {/* Product Info */}
        <div className='flex items-center gap-4'>
          <img
            className='w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-md'
            src={product.image[0]}
            alt={product.name}
          />
          <div>
            <p className='font-medium text-base sm:text-lg' style={{ color: DARK_TEXT }}>
              {product.name}
            </p>
            <p className='text-sm text-gray-500 mt-1'>
              Price: {currency} {product.price}
            </p>
          </div>
        </div>

        {/* Quantity Input */}
        <div className='flex justify-center'>
          <input
            onChange={handleQuantityChange}
            value={quantity}
            className='border border-gray-300 w-16 text-center py-1 rounded-lg focus:ring-1 focus:ring-gray-400 focus:border-gray-400 transition'
            min={1}
            type='number'
          />
        </div>

        {/* Subtotal */}
        <p className='font-semibold text-center hidden sm:block'>
          {currency} {(product.price * quantity).toFixed(2)}
        </p>

        {/* Delete */}
        <div className='flex justify-center'>
          <img
            onClick={handleRemove}
            className='w-5 sm:w-6 cursor-pointer opacity-70 hover:opacity-100 transition duration-150'
            src={assets.bin_icon}
            alt='delete'
          />
        </div>
      </div>
    );
  };

  return (
    <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16'>
      {/* Heading */}
      <div className='text-3xl md:text-4xl mb-8'>
        <Title text1={'YOUR'} text2={'SHOPPING CART'} />
      </div>

      <hr className='border-gray-300 mb-2' />

      {/* Header Row */}
      <div className='hidden sm:grid grid-cols-[2fr_1fr_1fr_0.5fr] items-center gap-4 py-2 text-sm font-semibold text-gray-500 border-b border-gray-300'>
        <p>PRODUCT</p>
        <p className='text-center'>QUANTITY</p>
        <p className='text-center'>SUBTOTAL</p>
        <p className='text-center'>REMOVE</p>
      </div>

      {/* Product List */}
      <div className='mt-4'>
        {cartData.map((item) => (
          <CartItem key={item.itemId} item={item} />
        ))}
      </div>

      {/* Totals + Checkout */}
      <div className='flex justify-end mt-12 md:mt-20'>
        <div className='w-full lg:w-[450px]'>
          <CartTotal />
          <div className='w-full text-end mt-8'>
            <button
              onClick={() => navigate('/place-order')}
              className='text-white text-base font-semibold px-10 py-4 rounded-lg transition duration-300 transform active:scale-95 hover:shadow-lg'
              style={{ backgroundColor: VIBRANT_GREEN }}
            >
              PROCEED TO CHECKOUT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
