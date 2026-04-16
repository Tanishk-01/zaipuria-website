import React from 'react'
import Heading from '../Heading/Heading'
import JwelleryCat from "../../assets/necklace2.jpg"
import SuitsCat from "../../assets/suit5.jpg"
import BagsCat from "../../assets/bag2.jpg"
import FootwearCat from "../../assets/shoe4.jpg"
import { Link } from 'react-router-dom'

const Category = () => {

    const renderCards = category.map(card => {
    return (
        <Link to={card.path} key={card.id}>
            <div className='group cursor-pointer'>

                {/* Image */}
                <div className='relative overflow-hidden rounded-xl'>

                    <img
                        src={card.image}
                        alt={card.title}
                        className='
                            w-full h-[260px] md:h-[380px] object-cover
                            transition duration-700
                            group-hover:scale-105
                        '
                    />

                    {/* Soft overlay */}
                    <div className='
                        absolute inset-0 
                        bg-black/0 group-hover:bg-black/20
                        transition duration-500
                    '></div>

                </div>

                {/* Content */}
                <div className='mt-3 flex items-center justify-between px-1'>

                    <h3 className='text-sm md:text-base font-medium text-zinc-900 tracking-wide'>
                        {card.title}
                    </h3>

                    <span className='
                        text-xs md:text-sm text-zinc-500
                        transition-all duration-300
                        group-hover:text-[#7A0F2C]
                        group-hover:translate-x-1
                        group-hover:font-medium
                    '>
                        Shop →
                    </span>

                </div>

            </div>
        </Link>
    )
})

    return (
        <section className='bg-white'>
            <div className='max-w-[1400px] mx-auto px-5 md:px-10 py-10 md:py-16'>

                {/* Minimal Heading */}
                <Heading highlight='Shop' heading="by Category"/>

                {/* Grid */}
                <div className='grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6'>
                    {renderCards}
                </div>

            </div>
        </section>
    )
}

export default Category

const category = [
    {
        id: 1,
        title: 'Jewellery',
        image: JwelleryCat,
        path: "/jwellery"
    },
    {
        id: 2,
        title: 'Suits',
        image: SuitsCat,
        path: "/suits"
    },
    {
        id: 3,
        title: 'Bags',
        image: BagsCat,
        path: "/bags"

    },
    {
        id: 4,
        title: 'Footwear',
        image: FootwearCat,
        path: "/footwear"
    },
]