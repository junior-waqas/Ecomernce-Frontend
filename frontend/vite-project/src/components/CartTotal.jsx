import React from 'react'
import useShopStore from '../context/ShopContext'
import Title from './Title'
const CartTotal = () => {
    const cartSubtotal = useShopStore((state) => state.getCartAmount());
    const currency = useShopStore((state)=>state.currency)
    const delivery_fee = useShopStore((state)=>state.delivery_fee)
  return (
    <div className='w-full'>
      <div className='text-2xl'>
        <Title text1={"CART"} text2={"Totals"}/>
      </div>
      <div className='flex flex-col gap-2 mt-2 text-sm'>
        <div className='flex justify-between '>
            <p>Subtotal</p>
             <p>{currency} {cartSubtotal}.00</p>
        </div>
        <hr />
        <div className='flex justify-between '>
            <p>Shipping Fee</p>
            <p>{currency} {delivery_fee}.00</p>
        </div>
        <hr />
        <div className='flex justify-between' >
            <b>Total</b>
            <b>{currency} {cartSubtotal ===0 ? 0 : cartSubtotal + delivery_fee }.00</b>
        </div>
      </div>
    </div>
  )
}

export default CartTotal
