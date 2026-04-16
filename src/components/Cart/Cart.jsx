import React from 'react'
import { useShop } from '../../context/ShopContext'
import toast from "react-hot-toast";

const Cart = () => {

  const { cart, removeFromCart, increaseQty, decreaseQty } = useShop();

  // ✅ Safe total
  const total = cart.reduce((acc, item) => {
    const price = Number(item.price) || 0;
    const qty = Number(item.quantity) || 0;
    return acc + price * qty;
  }, 0);

  const handleCheckout = () => {
  toast.success("Checkout coming soon 🚀");
};

  return (
    <div className='min-h-screen bg-gradient-to-br from-[#fdf7f9] via-[#f8eef2] to-[#fdf7f9] py-20 mt-16'>

      <div className='max-w-[800px] md:max-w-[900px] mx-auto px-5'>

        {/* 🔥 Header */}
        <div className='flex justify-between items-center mb-10'>
          <h2 className='text-2xl md:text-4xl font-semibold text-[#7A0F2C]'>
            Your Cart
          </h2>

          {cart.length > 0 && (
            <div className='hidden md:block text-right'>
              <p className='text-sm text-zinc-500'>Total</p>
              <p className='text-xl font-bold text-[#7A0F2C]'>
                ₹{total}
              </p>
            </div>
          )}
        </div>

        {/* 🛒 EMPTY STATE */}
        {cart.length === 0 ? (
          <div className='flex flex-col items-center justify-center py-20 text-center'>

            <div className='text-5xl mb-4'>🛍️</div>

            <h2 className='text-xl font-semibold text-zinc-700'>
              Your cart is empty
            </h2>

            <p className='text-zinc-500 mt-2 text-sm'>
              Looks like you haven’t added anything yet
            </p>

            <button className='mt-6 px-6 py-2 rounded-full bg-[#9c2142] text-white 
              active:scale-95 transition'>
              Continue Shopping
            </button>

          </div>
        ) : (

          <div className='space-y-5'>

            {cart.map(item => (
              <div
                key={item.id}
                className='flex flex-row items-center justify-between gap-5 
                p-5 rounded-2xl bg-white shadow-md 
                hover:shadow-xl hover:-translate-y-1 
                transition-all duration-300'
              >

                {/* LEFT */}
                <div className='flex items-center gap-4 w-full md:w-auto'>

                  <img
                    src={item.image}
                    alt={item.name}
                    className='w-40 h-40 object-cover rounded-xl'
                  />

                  <div>

                    <h3 className='text-base font-semibold text-zinc-800'>
                      {item.name}
                    </h3>

                    {/* Quantity */}
                    <div className='flex items-center gap-3 mt-4'>

                      <button
                        onClick={() => {
                          decreaseQty(item.id);
                          toast.success("Quantity updated");
                        }}
                        disabled={item.quantity <= 1}
                        className='w-9 h-9 flex items-center justify-center rounded-full 
                        bg-[#9c2142]/10 text-[#9c2142] 
                        hover:bg-[#9c2142] hover:text-white 
                        active:scale-90 transition disabled:opacity-30'
                      >
                        -
                      </button>

                      <span className='font-medium'>{item.quantity}</span>

                      <button
                        onClick={() => {
                          increaseQty(item.id);
                          toast.success("Quantity updated");
                        }}
                        className='w-9 h-9 flex items-center justify-center rounded-full 
                        bg-[#9c2142]/10 text-[#9c2142] 
                        hover:bg-[#9c2142] hover:text-white 
                        active:scale-90 transition'
                      >
                        +
                      </button>

                    </div>

                  </div>

                </div>

                {/* RIGHT */}
                <div className='text-right  w-fit md:w-auto'>

                  <p className='text-lg font-semibold text-[#7A0F2C]'>
                    ₹{item.price * item.quantity}
                  </p>

                  <button
                    onClick={() => {
                      removeFromCart(item.id);
                      toast.success("Removed from cart");
                    }}
                    className='text-sm text-red-500 mt-1 active:scale-95 transition'
                  >
                    Remove
                  </button>

                </div>

              </div>
            ))}

            {/* 💰 TOTAL + CHECKOUT */}
            <div className='mt-10 p-6 rounded-2xl bg-white shadow-md flex justify-between items-center'>

              <div>
                <p className='text-sm text-zinc-500'>Total</p>
                <p className='text-xl font-bold text-[#7A0F2C]'>
                  ₹{total}
                </p>
              </div>

              <button
                onClick={handleCheckout}
                className='px-6 py-2 rounded-full bg-[#9c2142] text-white 
                shadow-md hover:shadow-lg hover:bg-[#7A0F2C] 
                active:scale-95 transition-all'
              >
                Checkout
              </button>

            </div>

          </div>
        )}

      </div>
    </div>
  )
}

export default Cart