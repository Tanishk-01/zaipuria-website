import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgJwellery from "../../assets/Hero1.png"
const Jwellery = () => {
  return (
    <div>

      <CategoryPage title="Jewellery" bgImage={BgJwellery} categories={["Jwellery"]} />
    </div>
  )
}

export default Jwellery
