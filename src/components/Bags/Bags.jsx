import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgBags from "../../assets/Hero4.png"
const Bags = () => {
  return (
    <div>
      <CategoryPage title="Bags" bgImage={BgBags} categories={["Bags"]} />
    </div>
  )
}

export default Bags