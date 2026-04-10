import React, { useEffect, useState } from 'react'
import { GoHeartFill } from "react-icons/go";
import { HiMiniShoppingBag } from "react-icons/hi2";
import { IoSearch } from "react-icons/io5";
import { TbMenu2 } from "react-icons/tb";
import './Navbar.css'
import { Link } from 'react-router-dom';
import { useShop } from "../../context/ShopContext";

const Navbar = () => {

    const [showMenu, setShowMenu] = useState(false);
    const [isScroll, setIsScroll] = useState(false);

    // 🔥 Context data
    const { cart, wishlist } = useShop();

    const toggleMenu = () => {
        setShowMenu(!showMenu);
    }

    useEffect(() => {
        const handleScroll = () => {
            setIsScroll(window.scrollY > 10)
        }
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    return (
        <div>
            <header className={`bg-[#7A0F2C]/95 backdrop-blur-md border-b border-[#FFD700]/20 fixed top-0 right-0 left-0 z-40 ${isScroll ? 'shadow-lg' : ''}`}>

                <nav className='max-w-[1400px] mx-auto md:h-[10vh] h-[8vh] text-[#F5E6DA] px-10 flex justify-between items-center '>

                    {/* Logo */}
                    <Link to="/" onClick={scrollToTop} className='navbar-logo flex items-center gap-2 group'>
                        <img src="/03.png" alt="Logo" className='h-10 w-auto' />
                    </Link>

                    {/* Desktop Menu */}
                    <ul className='md:flex items-center gap-x-12 text-sm tracking-wider hidden'>

                        <li className='relative'>
                            <Link to="/" onClick={scrollToTop} className='text-l text-[#FFD700] font-semibold'>
                                Home
                            </Link>
                            <span className='absolute left-0 -bottom-1 w-full h-[1px] bg-[#FFD700]'></span>
                        </li>

                        <li className='relative group'>
                            <Link to="/about" className='font-semibold hover:text-[#FFD700]'>
                                About Us
                            </Link>
                        </li>

                        <li className='relative group'>
                            <a href="/#process" className='font-semibold hover:text-[#FFD700]'>
                                Process
                            </a>
                        </li>

                        <li className='relative group'>
                            <Link to="/contact" className='font-semibold hover:text-[#FFD700]'>
                                Contact Us
                            </Link>
                        </li>

                    </ul>

                    {/* nav Action */}
                    <div className='flex items-center gap-x-6'>

                        {/* Search */}
                        <div className="md:flex items-center bg-[#F5E6DA]/10 backdrop-blur-md border border-[#FFD700]/20 rounded-full px-4 py-2 w-[260px] transition-all duration-300 hover:border-[#FFD700]/60 hover:bg-[#F5E6DA]/20 hover:shadow-[0_0_10px_rgba(255,215,0,0.2)] focus-within:border-[#FFD700] hidden">
                            <input
                                type="text"
                                placeholder="Search products..."
                                className="bg-transparent outline-none text-sm text-[#F5E6DA] placeholder:text-[#F5E6DA]/60 w-full"
                            />
                            <IoSearch className="text-[#FFD700] text-lg mr-2" />
                        </div>

                        {/* ❤️ Wishlist */}
                        <div className='relative text-xl hover:text-[#FFD700] transition cursor-pointer'>
                            <GoHeartFill />

                            {wishlist.length > 0 && (
                                <span className='absolute -top-2 -right-2 bg-[#FFD700] text-black text-[10px] px-1.5 py-[1px] rounded-full font-semibold'>
                                    {wishlist.length}
                                </span>
                            )}
                        </div>

                        {/* 🛒 Cart */}
                        <Link to="/cart" className='relative text-xl hover:text-[#FFD700] transition cursor-pointer'>
                            <HiMiniShoppingBag />

                            {cart.length > 0 && (
                                <span className='absolute -top-2 -right-2 bg-[#FFD700] text-black text-[10px] px-1.5 py-[1px] rounded-full font-semibold'>
                                    {cart.length}
                                </span>
                            )}
                        </Link>

                        {/* Mobile Menu Button */}
                        <button className='text-xl hover:text-[#FFD700] md:hidden' onClick={toggleMenu}>
                            <TbMenu2 />
                        </button>

                    </div>

                    {/* Mobile Menu */}
                    <ul className={`bg-[#7A0F2C]/70 backdrop-blur-xl md:hidden flex flex-col gap-y-10 p-10 absolute top-16 -right-full transition-all duration-500 ${showMenu ? 'right-0' : ""}`}>

                        <li className='relative'>
                            <Link to="/" className='text-l text-[#FFD700] font-semibold'>
                                Home
                            </Link>
                            <span className='absolute left-0 -bottom-1 w-full h-[1px] bg-[#FFD700]'></span>
                        </li>

                        {["About Us", "Process", "Contact Us"].map((item, index) => (
                            <li key={index} className='relative group'>
                                <a href="#" className='text-l font-semibold hover:text-[#FFD700] transition duration-300'>
                                    {item}
                                </a>
                                <span className='absolute left-0 -bottom-1 w-0 h-[1px] bg-[#FFD700] transition-all duration-300 group-hover:w-full'></span>
                            </li>
                        ))}

                        <li className="flex items-center bg-[#F5E6DA]/10 backdrop-blur-md border border-[#FFD700]/20 rounded-full px-4 py-2 w-[260px]">
                            <input
                                type="text"
                                placeholder="Search products..."
                                className="bg-transparent outline-none text-sm text-[#F5E6DA] placeholder:text-[#F5E6DA]/60 w-full"
                            />
                            <IoSearch className="text-[#FFD700] text-lg mr-2" />
                        </li>

                    </ul>

                </nav>
            </header>
        </div>
    )
}

export default Navbar