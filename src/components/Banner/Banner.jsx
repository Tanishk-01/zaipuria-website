import React from 'react'

const Banner = ({ title, bgImage }) => {
  return (
    <div className="relative h-[65vh] mt-24 flex items-center justify-center overflow-hidden">

      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url(${bgImage})` }}
      ></div>

      {/* Dark Luxury Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/80"></div>

      {/* Bottom Fade (depth) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

      {/* Soft Spotlight Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,215,170,0.15),transparent_60%)]"></div>

      {/* Title (NO BOX → Premium Look) */}
      <div className="relative z-10 text-center">
        <h2 className="text-5xl md:text-7xl font-semibold tracking-wider bg-gradient-to-r from-[#fff] via-[#f5d98b] to-[#fff] bg-clip-text text-transparent">
          {title}
        </h2>

        {/* Underline Accent */}
        <div className="mt-4 w-20 h-[2px] mx-auto bg-gradient-to-r from-[#D4AF37] to-[#FFD700]"></div>
      </div>

    </div>
  )
}

export default Banner