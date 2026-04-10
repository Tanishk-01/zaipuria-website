import React from 'react'
import { useShop } from '../../context/ShopContext'

const Cart = () => {

  const { cart, removeFromCart, increaseQty, decreaseQty } = useShop();

  // 💰 Total Price
  const total = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className='min-h-screen bg-gradient-to-br from-[#fdf7f9] via-[#f8eef2] to-[#fdf7f9] py-24 mt-16'>

      <div className='max-w-[1200px] mx-auto px-6'>

        {/* 🔥 Header with Total */}
        <div className='flex items-center justify-between mb-12'>

          <h2 className='text-4xl font-semibold text-[#7A0F2C]'>
            Your Cart
          </h2>

          {cart.length > 0 && (
            <div className='text-right'>
              <p className='text-sm text-zinc-500'>Total</p>
              <p className='text-2xl font-bold text-[#7A0F2C]'>
                ₹{total}
              </p>
            </div>
          )}

        </div>

        {cart.length === 0 ? (
          <p className='text-zinc-500'>Your cart is empty 🛒</p>
        ) : (
          <div className='space-y-6'>

            {cart.map(item => (
              <div
                key={item.id}
                className='grid grid-cols-[2fr_1fr_1fr_auto] items-center gap-6 
                p-6 rounded-2xl 
                bg-white/40 backdrop-blur-xl border border-white/30
                shadow-[0_10px_40px_rgba(0,0,0,0.05)]
                hover:shadow-[0_20px_60px_rgba(156,33,66,0.2)]
                transition-all duration-500'
              >

                {/* Product Info */}
                <div className='flex items-center gap-5 min-w-0'>
                  <img
                    src={item.image}
                    className='w-24 h-24 object-cover rounded-xl'
                  />

                  <div className='min-w-0'>
                    <h3 className='text-lg font-semibold text-zinc-800 truncate'>
                      {item.name}
                    </h3>
                    <p className='text-sm text-zinc-500 mt-1'>
                      ₹{item.price}
                    </p>
                  </div>
                </div>

                {/* Quantity */}
                <div className='flex items-center justify-center gap-3'>
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className='w-8 h-8 flex items-center justify-center rounded-full 
                    bg-[#9c2142]/10 text-[#9c2142] 
                    hover:bg-[#9c2142] hover:text-white transition'
                  >
                    -
                  </button>

                  <span className='font-medium text-zinc-800'>
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => increaseQty(item.id)}
                    className='w-8 h-8 flex items-center justify-center rounded-full 
                    bg-[#9c2142]/10 text-[#9c2142] 
                    hover:bg-[#9c2142] hover:text-white transition'
                  >
                    +
                  </button>
                </div>

                {/* Price */}
                <p className='text-lg font-semibold text-[#7A0F2C] text-center'>
                  ₹{item.price * item.quantity}
                </p>

                {/* Remove */}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className='text-sm text-red-500 hover:underline text-right'
                >
                  Remove
                </button>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  )
}

export default Cart