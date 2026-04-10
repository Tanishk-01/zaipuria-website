import React from 'react'
import { motion, useScroll, useTransform } from "framer-motion"

// ✅ Images
import beginningImg from "../../assets/begining.jpg"
import craftingImg from "../../assets/crafting.jpg"
import backgroundImg from "../../assets/background.jpg"

const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 }
  }
}

const About = () => {

  // ✅ GLOBAL SCROLL (smooth)
  const { scrollY } = useScroll()

  // 🎬 Subtle parallax (VERY IMPORTANT: keep low values)
  const heroY = useTransform(scrollY, [0, 500], [0, -40])
  const imageY = useTransform(scrollY, [0, 1000], [0, -25])

  return (
    <div className='bg-gradient-to-br from-[#fdf7f9] via-[#f8eef2] to-[#fdf7f9]'>

      {/* 🟡 HERO */}
      <section className='h-screen flex flex-col justify-center items-center text-center px-6 relative overflow-hidden'>

        <motion.img
          src={backgroundImg}
          style={{ y: heroY }}
          className='absolute inset-0 w-full h-full object-cover opacity-40 will-change-transform'
        />

        <div className='relative z-10'>
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            className='text-5xl md:text-6xl font-semibold text-[#7A0F2C] leading-tight'
          >
            A Story Woven<br /> in Tradition
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            transition={{ delay: 0.2 }}
            className='mt-6 max-w-[600px] text-zinc-600'
          >
            Zaipuria brings the soul of Jaipur into modern fashion — where every thread carries heritage.
          </motion.p>
        </div>

      </section>

      {/* 🟡 STORY */}
      <section className='max-w-[1200px] mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center'>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <h2 className='text-3xl font-semibold text-[#7A0F2C] mb-4'>
            Our Beginning
          </h2>
          <p className='text-zinc-600 leading-relaxed'>
            Born in the vibrant streets of Jaipur, Zaipuria started with a vision
            to preserve the beauty of handcrafted traditions. What began as an idea
            soon became a journey of reviving culture through design.
          </p>
        </motion.div>

        <motion.div
          style={{ y: imageY }}
          className='h-[350px] rounded-2xl overflow-hidden relative group'
        >
          <img
            src={beginningImg}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-700 will-change-transform"
          />
          <div className='absolute inset-0 bg-[#7A0F2C]/20'></div>
        </motion.div>

      </section>

      {/* 🟡 CULTURE */}
      <section className='relative py-32 text-center overflow-hidden'>

        <motion.img
          src={backgroundImg}
          style={{ y: imageY }}
          className='absolute inset-0 w-full h-full object-cover opacity-40 will-change-transform'
        />

        <div className='absolute inset-0 bg-[#7A0F2C]/5'></div>

        <motion.div
          className='relative z-10 max-w-[800px] mx-auto px-6'
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <h2 className='text-3xl font-semibold text-[#7A0F2C] mb-6'>
            Rooted in Culture
          </h2>

          <p className='text-zinc-600 leading-relaxed'>
            Every piece reflects the heritage of Rajasthan — from block prints
            to detailed embroidery — blending history with modern silhouettes.
          </p>
        </motion.div>

      </section>

      {/* 🟡 CRAFT */}
      <section className='max-w-[1200px] mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center'>

        <motion.div
          style={{ y: imageY }}
          className='h-[350px] rounded-2xl overflow-hidden relative group'
        >
          <img
            src={craftingImg}
            className="w-full h-full object-cover group-hover:scale-105 transition duration-700 will-change-transform"
          />
          <div className='absolute inset-0 bg-[#7A0F2C]/20'></div>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <h2 className='text-3xl font-semibold text-[#7A0F2C] mb-4'>
            Crafted with Purpose
          </h2>

          <p className='text-zinc-600 leading-relaxed'>
            We collaborate with skilled artisans, ensuring every design carries
            authenticity. Each product is a blend of passion, precision, and tradition.
          </p>
        </motion.div>

      </section>

      {/* 🟡 VISION */}
      <section className='text-center max-w-[800px] mx-auto px-6 py-24'>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <h2 className='text-3xl font-semibold text-[#7A0F2C] mb-6'>
            Our Vision
          </h2>

          <p className='text-zinc-600 leading-relaxed'>
            To bring Indian craftsmanship to the global stage — making tradition
            wearable, accessible, and timeless.
          </p>
        </motion.div>

      </section>

    </div>
  )
}

export default About