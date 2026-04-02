import React from 'react'
import CategoryPage from '../CategoryPage/CategoryPage'
import BgSuits from "../../assets/Hero2.png"
const Suits = () => {
  return (
    <div>
      <CategoryPage title="Suits" bgImage={BgSuits} categories={["Suits"]}/>
    </div>
  )
}

export default Suits
