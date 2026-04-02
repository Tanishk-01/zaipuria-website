import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgFootwear from "../../assets/Hero5.png"
const Footwear = () => {
  return (
    <div>
      <CategoryPage title="Footwear" bgImage={BgFootwear} categories={["Footwear"]}/>
    </div>
  )
}

export default Footwear
