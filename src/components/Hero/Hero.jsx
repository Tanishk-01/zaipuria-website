import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";

import Hero1 from "../../assets/Hero1.png";
import Hero2 from "../../assets/Hero2.png";
import Hero3 from "../../assets/Hero3.png";
import { path } from "framer-motion/client";
import { Link } from "react-router-dom";


const slides = [
  {
    image: Hero1,
    title: "Rooted in Jaipur,\nStyled for Today",
    desc: "Discover handcrafted elegance in every thread, jewel and detail.",
    btn: "Shop Jewelry",
    path: "/jwellery"
  },

  {
    image: Hero2,
    title: "Wear the Tradition,\nFeel the Luxury",
    desc: "Premium block prints and handcrafted apparel.",
    btn: "Shop Apparel",
    path: "/suits"
  },
  {
    image: Hero3,
    title: "Explore Everything,\nIn One Place",
    desc: "From pottery to mojris — discover all collections.",
    btn: "Shop All",
    path: "/allproducts"
  },
];

const Hero = () => {
  return (
    <section >
      <div className="  flex item-cent">

  <Swiper
    modules={[Autoplay, EffectFade]}
    effect="fade"
    autoplay={{ delay: 4000, disableOnInteraction: false }}
    loop={true}
    className="h-full"
  >
    {slides.map((slide, index) => (
      <SwiperSlide key={index}>
        
        <div
          className="w-full md:h-[100vh] h-[50vh] bg-cover bg-no-repeat bg-[center_right] relative"
          style={{ backgroundImage: `url(${slide.image})` }}
        >

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent"></div>

          {/* Content */}
          <div className="relative z-10 max-w-[1400px] mx-auto h-full flex items-center px-10">

            <div className="text-[#F5E6DA] max-w-xl space-y-6">

              <h1 className="md:text-5xl text-3xl font-[Cinzel] leading-tight whitespace-pre-line">
                {slide.title}
              </h1>

              <p className="md:text-lg text-s text-[#F5E6DA]/80">
                {slide.desc}
              </p>

              <Link to={slide.path} className="bg-[#9c2142] text-black px-6 py-3 rounded-full font-semibold hover:brightness-110 transition">
                {slide.btn}
              </Link>

            </div>

          </div>

        </div>

      </SwiperSlide>
    ))}
  </Swiper>
    </div>
</section>
  );
};

export default Hero;