import React from 'react'
import Navbar from '../Navbar/Navbar'
import Hero from '../Hero/Hero'
import Category from '../Category/Category'
import Products from '../Products/Products'
import Process from '../Process/Process'
import Testimonials from '../Testimonials/Testimonials'
import Footer from '../Footer/Footer'
const Home = () => {
  return (
    <div>
      <Hero/>
      <Category/>
      <Products/>
      <Process/>
      <Testimonials/>
    </div>
  )
}

export default Home
