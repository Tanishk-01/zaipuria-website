import React from 'react'
import { FaHeart, FaPlus } from 'react-icons/fa'
import { useShop } from "../../context/ShopContext";
import { useNavigate } from "react-router-dom";

const Cards = ({ id, image, name, price }) => {

    const { addToCart, toggleWishlist, wishlist } = useShop();
    const navigate = useNavigate();

    const isLiked = wishlist.some(item => item.id === id);

    return (
        <div 
            onClick={() => navigate(`/product/${id}`)}   // 🔥 NAVIGATION
            className='group cursor-pointer'
        >

            {/* Image */}
            <div className='relative overflow-hidden bg-zinc-50'>

                {/* ❤️ Wishlist */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();   // 🔥 PREVENT NAVIGATION
                        toggleWishlist({ id, image, name, price });
                    }}
                    className='absolute top-3 left-3 z-10 text-xl'
                >
                    <FaHeart className={`${isLiked ? 'text-red-500' : 'text-zinc-300'} hover:scale-110`} />
                </button>

                {/* 🛒 Add to Cart */}
                <div className='absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition'>
                    <button
                        onClick={(e) => {
                            e.stopPropagation();   // 🔥 PREVENT NAVIGATION
                            addToCart({ id, image, name, price, quantity: 1 });
                        }}
                        className='bg-[#9c2142] text-white p-2 rounded-full shadow-md'
                    >
                        <FaPlus />
                    </button>
                </div>

                {/* Image */}
                <img
                    src={image}
                    alt={name}
                    className='w-full h-[250px] md:h-[320px] object-cover transition-transform duration-700 group-hover:scale-105'
                />

                {/* Hover Overlay */}
                <div className='absolute inset-0 bg-black/0 group-hover:bg-black/10 transition duration-500'></div>
            </div>

            {/* Content */}
            <div className='mt-3 flex justify-between items-start'>
                <div>
                    <h3 className='text-sm md:text-base font-medium text-zinc-900 leading-tight line-clamp-2'>
                        {name}
                    </h3>
                    <p className='text-sm text-zinc-500 mt-1'>
                        ₹{price}
                    </p>
                </div>

                <span className='text-xs text-zinc-400 group-hover:translate-x-1 transition'>
                    →
                </span>
            </div>

        </div>
    )
}

export default Cards