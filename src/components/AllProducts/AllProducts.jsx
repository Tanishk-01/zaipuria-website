import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgAllProducts from "../../assets/Hero3.png"
const AllProducts = () => {
  return (
    <div>
      <CategoryPage title="All Products" bgImage={BgAllProducts} categories={['All']}/>
    </div>
  )
}

export default AllProducts
