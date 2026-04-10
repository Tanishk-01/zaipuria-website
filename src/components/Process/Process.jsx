import React from 'react'
import Heading from '../Heading/Heading'
import { PiFactory, PiPlant } from "react-icons/pi";
import { SlBadge } from 'react-icons/sl';
import { BsTruck } from 'react-icons/bs';
import { motion } from 'framer-motion';

const steps = [
    {
        id: 1,
        title: 'Sourcing',
        para: 'Carefully selecting premium raw materials from trusted suppliers.',
        icon: <PiPlant />
    },
    {
        id: 2,
        title: 'Manufacturing',
        para: 'Crafting products with precision and modern techniques.',
        icon: <PiFactory />
    },
    {
        id: 3,
        title: 'Quality Control',
        para: 'Ensuring every product meets our highest standards.',
        icon: <SlBadge />
    },
    {
        id: 4,
        title: 'Logistics',
        para: 'Fast and reliable delivery to your doorstep.',
        icon: <BsTruck />
    },
];

const Process = () => {
    return (
        <section id="process" className="relative overflow-hidden bg-gradient-to-br from-[#fdf7f9] via-[#f8eef2] to-[#fdf7f9] py-24">

            {/* Ambient Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#9c2142]/20 blur-[140px] rounded-full"></div>

            <div className='relative max-w-[1200px] mx-auto px-6'>

                {/* Heading */}
                <div className='mb-20'>
                    <Heading highlight="Our" heading="Process" />
                </div>

                {/* Timeline */}
                <div className="relative">

                    {/* Center Line */}
                    <div className="hidden md:block absolute left-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-transparent via-zinc-300 to-transparent"></div>

                    {steps.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 80 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            viewport={{ once: true }}
                            className={`relative flex flex-col md:flex-row items-center md:items-start mb-20 ${
                                index % 2 === 0 ? 'md:flex-row-reverse' : ''
                            }`}
                        >

                            {/* Content */}
                            <div className="w-full md:w-1/2 px-4">

                                <div className="p-6 rounded-2xl 
                                    bg-white/40 backdrop-blur-xl border border-white/30 
                                    shadow-[0_10px_40px_rgba(0,0,0,0.05)]
                                    hover:shadow-[0_20px_60px_rgba(156,33,66,0.25)]
                                    transition-all duration-500
                                    hover:-translate-y-2">

                                    {/* Icon */}
                                    <div className="w-12 h-12 flex items-center justify-center rounded-full 
                                        bg-[#9c2142]/10 text-[#9c2142] text-xl mb-4
                                        hover:bg-[#9c2142] hover:text-white transition-all duration-300">
                                        {item.icon}
                                    </div>

                                    {/* Title */}
                                    <h3 className="text-xl font-semibold text-zinc-800">
                                        {item.title}
                                    </h3>

                                    {/* Text */}
                                    <p className="text-zinc-600 mt-2 leading-relaxed">
                                        {item.para}
                                    </p>
                                </div>
                            </div>

                            {/* Center Node */}
                            <div className="relative z-10 flex items-center justify-center w-14 h-14 rounded-full 
                                bg-white border border-zinc-200 shadow-lg text-zinc-800 font-semibold
                                my-6 md:my-0">
                                {item.id}
                            </div>

                            {/* Empty space for alignment */}
                            <div className="hidden md:block w-1/2"></div>

                        </motion.div>
                    ))}

                </div>
            </div>
        </section>
    )
}

export default Process;