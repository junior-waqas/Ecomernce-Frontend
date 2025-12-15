import React, { useState } from 'react'
import Title from '../components/Title'
import CartTotal from '../components/CartTotal'
import { useNavigate } from 'react-router-dom'

const PlaceOrder = () => {
  const navigate = useNavigate()
  const VIBRANT_GREEN = '#00A95F';
  const DARK_TEXT = '#1F2937';

  // State for payment method selection
  const [paymentMethod, setPaymentMethod] = useState('cod');

  // Placeholder for form submission
  const handlePlaceOrder = (e) => {
    e.preventDefault();
    // Add actual order processing logic here, using the 'paymentMethod' state
    console.log(`Placing order using method: ${paymentMethod}`);
    // navigate('/order-confirmation'); // Example navigation after submission
  }

  // Helper component for styled inputs
  const InputField = (props) => (
    <input
      // 💡 STYLE FIX: Added visible gray border to input fields
      className='border border-gray-400 rounded-lg py-3.5 px-4 w-full text-gray-700 outline-none focus:border-gray-500 focus:ring-2 focus:ring-blue-100 transition duration-150 placeholder-gray-400'
      {...props}
      required
    />
  );

  return (
    <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16'>

      <form onSubmit={handlePlaceOrder} className='flex flex-col lg:flex-row justify-between gap-12'>

        {/* ⬅️ LEFT SIDE: DELIVERY INFORMATION FORM (55% Width) */}
        <div className='flex flex-col gap-8 w-full lg:w-[55%] p-6 border border-gray-100 rounded-xl shadow-lg bg-white'>

          {/* Title */}
          <div className='text-3xl font-extrabold pb-2 border-b' style={{ color: DARK_TEXT }}>
            <Title text1={"DELIVERY"} text2={'INFORMATION'} />
          </div>

          {/* --- Input Fields Grid --- */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>

            <InputField placeholder='First Name' type="text" name="firstName" />
            <InputField placeholder='Last Name' type="text" name="lastName" />

            <div className='sm:col-span-2'>
              <InputField placeholder='Email' type="email" name="email" />
            </div>

            <div className='sm:col-span-2'>
              <InputField placeholder='Street Address' type="text" name="street" />
            </div>

            <InputField placeholder='City' type="text" name="city" />
            <InputField placeholder='State' type="text" name="state" />

            <InputField placeholder='Zip Code' type="number" name="zipCode" />
            <InputField placeholder='Phone Number' type="tel" name="phoneNumber" />
          </div>

        </div>

        {/* ➡️ RIGHT SIDE: ORDER SUMMARY & PAYMENT (40% Width) */}
        <div className='w-full lg:w-[40%] mt-8 lg:mt-0'>

          {/* --- Order Total --- */}
          <div className='border border-gray-200 p-6 rounded-xl shadow-md bg-white'>
            <h2 className='text-xl font-bold mb-4 border-b pb-2' style={{ color: DARK_TEXT }}>Order Summary</h2>
            <CartTotal />
          </div>

          {/* --- Payment Methods --- */}
          <div className='mt-8 p-6 border border-gray-200 rounded-xl shadow-md bg-white'>
            <h2 className='text-xl font-bold mb-4' style={{ color: DARK_TEXT }}>Select Payment Method</h2>

            {/* Payment Options Buttons */}
            <div className='flex flex-col gap-3'>

              {/* 💳 Online Payment */}
              <button
                type="button"
                onClick={() => setPaymentMethod('online')}
                // 💡 STYLE FIX: White background, black border/text, rounded corners
                className={`flex items-center justify-between text-base font-medium border-2 px-4 py-3 cursor-pointer rounded-full transition duration-150 w-full text-black bg-white
                                    ${paymentMethod === 'online' ? 'active-payment' : ''}`
                }
                style={{
                  borderColor: paymentMethod === 'online' ? VIBRANT_GREEN : DARK_TEXT
                }}
              >
                <span className="flex-1 text-left">Credit Card</span>
                {paymentMethod === 'online' && <span className="text-xl" style={{ color: VIBRANT_GREEN }}></span>}
              </button>

              {/* 💵 Cash on Delivery */}
              <button
                type="button"
                onClick={() => setPaymentMethod('cod')}
                // 💡 STYLE FIX: White background, black border/text, rounded corners
                className={`flex items-center justify-between text-base font-medium border-2 px-4 py-3 cursor-pointer rounded-full transition duration-150 w-full text-black bg-white
                                    ${paymentMethod === 'cod' ? 'active-payment' : ''}`
                }
                style={{
                  borderColor: paymentMethod === 'cod' ? VIBRANT_GREEN : DARK_TEXT
                }}
              >
                <span className="flex-1 text-left">Cash on Delivery (COD)</span>
                {paymentMethod === 'cod' && <span className="text-xl" style={{ color: VIBRANT_GREEN }}></span>}
              </button>
            </div>

            {/* PLACE ORDER BUTTON */}
            <div className='w-full text-center mt-8 pt-4 border-t'>
              <button
                type="submit"
                disabled={!paymentMethod}
                className='text-white text-base font-semibold px-16 py-4 rounded-full transition duration-300 transform active:scale-95 hover:shadow-xl disabled:bg-gray-400'
                style={{ backgroundColor: VIBRANT_GREEN }}
              >
                PLACE ORDER
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

export default PlaceOrder;