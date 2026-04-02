import { footer } from 'framer-motion/client'
import React from 'react'
import { IoIosArrowForward } from 'react-icons/io'

const Footer = () => {
    return (
        <footer className='bg-[#7A0F2C]/95 py-10'>
            <div className='flex flex-wrap max-w-[1400px] mx-auto px-10'>
                <div className='flex-1 basis-[300px]'>
                    <a href="#" className='navbar-logo flex items-center gap-2 group'>
                        <img src="/03.png" alt="Logo" className='h-10 w-auto' />
                    </a>

                    <p className='text-white mt-6 max-w-[350px]'>
                         2026 &copy; All rights reserved. Made with ❤️ 
                    </p>
                </div>
                <ul className='flex-1'>
                    <li>
                        <h5 className = 'text-white text-2xl font-bold'>Company</h5>
                    </li>
                    <li className='mt-4 relative group w-fit'>
                        <a href="#" className='text-white hover:text-[#FFD700] transition duration-300'>About</a>
                        <span className='absolute left-0 -bottom-1 w-0 h-[1px] bg-[#FFD700] transition-all duration-300 group-hover:w-full'></span>
                    </li>
                    <li className='mt-4 relative group w-fit'>
                        <a href="#" className='text-white hover:text-[#FFD700] transition duration-300'>FAQ'S</a>
                        <span className='absolute left-0 -bottom-1 w-0 h-[1px] bg-[#FFD700] transition-all duration-300 group-hover:w-full'></span>
                    </li>
                </ul>
                <ul className='flex-1'>
                    <li>
                        <h5 className = 'text-white text-2xl font-bold'>Support</h5>
                    </li>
                    <li className='mt-4 relative group w-fit'>
                        <a href="#" className='text-white hover:text-[#FFD700] transition duration-300'>Support Center</a>
                        <span className='absolute left-0 -bottom-1 w-0 h-[1px] bg-[#FFD700] transition-all duration-300 group-hover:w-full'></span>
                    </li>
                    <li className='mt-4 relative group w-fit'>
                        <a href="#" className='text-white hover:text-[#FFD700] transition duration-300'>Feedback</a>
                        <span className='absolute left-0 -bottom-1 w-0 h-[1px] bg-[#FFD700] transition-all duration-300 group-hover:w-full'></span>
                    </li>
                    <li className='mt-4 relative group w-fit'>
                        <a href="#" className='text-white hover:text-[#FFD700] transition duration-300'>Contact Us</a>
                        <span className='absolute left-0 -bottom-1 w-0 h-[1px] bg-[#FFD700] transition-all duration-300 group-hover:w-full'></span>
                    </li>
                </ul>
                <div>
                    <h5 className = 'text-white text-2xl font-bold'>Stay Connected</h5>
                    <p className='text-white mt-4'>
                        Question or Feedback? <br />
                        We would love to hear from you!
                    </p>
                    <div className='items-center mt-3 bg-[#F5E6DA]/10 backdrop-blur-md border border-[#FFD700]/20 rounded-full px-4 py-2 transition-all duration-300 hover:border-[#FFD700]/60 hover:bg-[#F5E6DA]/20 hover:shadow-[0_0_10px_rgba(255,215,0,0.2)] focus-within:border-[#FFD700]'>
                        <input type="email" name='email' id='email' autoComplete='off' placeholder='Email Address' className='bg-transparent outline-none text-sm text-[#F5E6DA] placeholder:text-[#F5E6DA]/60 '/>
                        <button className='text-[#FFD700] text-lg mr-2'>
                            <IoIosArrowForward />
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
