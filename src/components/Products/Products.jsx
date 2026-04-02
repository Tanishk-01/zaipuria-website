import React, { useState } from 'react'
import Heading from '../Heading/Heading'
import ProductList from '../ProductList/ProductList'
import Cards from '../Cards/Cards'
import Button from '../Button/Button'
import { Link } from 'react-router-dom'
const Products = () => {

    const categories = ["All", "Bags", "Footwear", "Jwellery", "Suits"]
    const [activeTab, setActiveTab] = useState('All');

    let filteredItems = activeTab === 'All' ? ProductList : ProductList.filter(item=> item.category=== activeTab)

    const renderCards = filteredItems.slice(0,8).map(product => {
        return(
            <Cards image={product.image} name={product.name} price={product.price}/>
        )
    })

  return (
    <section>
      <div className='max-w-[1400px] mx-auto px-5 md:px-10 py-10'>

        <Heading highlight='Our' heading="Products"/>

        {/* Tabs */}
        <div className='flex gap-3 justify-center mt-10 flex-wrap'>
          {categories.map(category => {
            return (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`px-5 py-2 text-sm md:text-base cursor-pointer rounded-full transition-all duration-300
                ${
                  activeTab === category
                    ? 'bg-[#9c2142] text-white'
                    : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>

            {/* Products Listing  */}
            <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 mt-12'>
                {renderCards}
            </div>

            <div className='mt-10 mx-auto w-fit'>
                <Link to="/allproducts" className = "bg-[#9c2142] text-black px-6 py-3 rounded-full font-semibold hover:brightness-110 transition">
                    View All 
                </Link>
            </div>
      </div>
    </section>
  )
}

export default Products