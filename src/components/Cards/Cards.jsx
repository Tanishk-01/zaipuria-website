import React, { useState } from 'react'
import { FaHeart, FaPlus } from 'react-icons/fa'

const Cards = ({ image, name, price }) => {

    const [liked, setLiked] = useState(false);

    return (
        <div className='group cursor-pointer'>

            {/* Image */}
            <div className='relative overflow-hidden bg-zinc-50'>

                {/* ❤️ Heart Icon */}
                <button
                    onClick={() => setLiked(!liked)}
                    className='absolute top-3 left-3 z-10 text-xl transition-all duration-300'
                >
                    <FaHeart className={`${liked ? 'text-red-500' : 'text-zinc-300'} hover:scale-110`} />
                </button>

                {/* ➕ Add Button */}
                <div className='absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition'>
                    <button className='bg-[#9c2142] text-white p-2 rounded-full shadow-md'>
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
                    <h3 className='text-sm md:text-base font-medium text-zinc-900 leading-tight'>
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