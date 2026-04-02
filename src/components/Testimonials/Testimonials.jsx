import React from 'react'
import Heading from '../Heading/Heading'
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'
import Customer1 from '../../assets/customer1.jpg'
import Customer2 from '../../assets/customer2.jpg'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { FaStar } from 'react-icons/fa'

const Testimonials = () => {
  return (
    <section className='bg-gradient-to-b from-white to-zinc-100'>
      <div className='max-w-[1400px] px-6 md:px-10 mx-auto py-16'>
        
        {/* Heading */}
        <Heading highlight="Customers" heading="Saying" />

        {/* Navigation */}
        <div className='flex justify-end py-6 gap-x-3'>
          <button className='custom-prev group w-11 h-11 rounded-xl bg-white shadow-md hover:shadow-xl transition flex justify-center items-center'>
            <IoIosArrowBack className='text-xl group-hover:-translate-x-1 transition' />
          </button>
          <button className='custom-next group w-11 h-11 rounded-xl bg-white shadow-md hover:shadow-xl transition flex justify-center items-center'>
            <IoIosArrowForward className='text-xl group-hover:translate-x-1 transition' />
          </button>
        </div>

        {/* Swiper */}
        <Swiper
          navigation={{ nextEl: ".custom-next", prevEl: ".custom-prev" }}
          loop={true}
          breakpoints={{
            640: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 25 },
            1024: { slidesPerView: 3, spaceBetween: 30 },
          }}
          modules={[Navigation]}
        >
          {review.map((item) => (
            <SwiperSlide key={item.id}>
              
              {/* Card */}
              <div className='relative h-full p-[1px] rounded-2xl bg-gradient-to-br from-[#7A0F2C] via-transparent to-[#7A0F2C]'>
                
                <div className='bg-white/70 backdrop-blur-xl rounded-2xl p-6 h-full shadow-md hover:shadow-2xl transition duration-500 hover:-translate-y-2'>
                  
                  {/* Top Section */}
                  <div className='flex gap-4 items-center'>
                    
                    <div className='w-16 h-16 rounded-full overflow-hidden border-2 border-[#7A0F2C] p-[2px]'>
                      <img
                        src={item.image}
                        className='w-full h-full object-cover rounded-full'
                      />
                    </div>

                    <div>
                      <h5 className='text-lg font-semibold text-zinc-800'>
                        {item.name}
                      </h5>
                      <p className='text-sm text-zinc-500'>
                        {item.profession}
                      </p>

                      {/* Stars */}
                      <div className='flex gap-1 mt-1 text-yellow-400'>
                        {Array.from({ length: item.rating }, (_, i) => (
                          <FaStar key={i} className='text-sm' />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Review Text */}
                  <p className='text-zinc-600 mt-5 text-sm leading-relaxed min-h-[110px]'>
                    {item.para}
                  </p>

                </div>
              </div>

            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  )
}

export default Testimonials

const review = [
  {
    id: 1,
    name: "Sachin",
    profession: "Developer",
    rating: 5,
    para: "Absolutely loved the quality! The fabric feels super premium and the print is exactly as shown. Fits perfectly and gives a very stylish vibe. Definitely coming back for more!",
    image: Customer1
  },
  {
    id: 2,
    name: "Payal",
    profession: "Influencer",
    rating: 4,
    para: "Great product overall! The design is really eye-catching and the material is comfortable. Delivery took a bit longer than expected, but the quality made up for it.",
    image: Customer2
  },
  {
    id: 3,
    name: "Madhu",
    profession: "Doctor",
    rating: 5,
    para: "This is hands down one of the best pieces I’ve bought recently. The print, the fit, everything just screams premium streetwear.",
    image: Customer2
  },
  {
    id: 4,
    name: "Shivani",
    profession: "Designer",
    rating: 4,
    para: "Really nice product for the price. The fabric is soft and breathable, perfect for daily wear.",
    image: Customer2
  },
  {
    id: 5,
    name: "Harsha",
    profession: "Chef",
    rating: 4,
    para: "You can actually feel the effort behind the design. It’s not just clothing, it’s a vibe.",
    image: Customer2
  }
]