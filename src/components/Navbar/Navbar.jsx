import React, { useEffect, useState } from 'react'
import { GoHeartFill } from "react-icons/go";
import { HiMiniShoppingBag } from "react-icons/hi2";
import { IoSearch } from "react-icons/io5";
import { TbMenu2 } from "react-icons/tb";
import { Link, useLocation } from 'react-router-dom';
import { useShop } from "../../context/ShopContext";

const Navbar = () => {

    const [showMenu, setShowMenu] = useState(false);
    const [isScroll, setIsScroll] = useState(false);
    const location = useLocation();

    const { cart, wishlist } = useShop();

    const toggleMenu = () => {
        setShowMenu(!showMenu);
    };

    const isActive = (path) => location.pathname === path;

    useEffect(() => {
        const handleScroll = () => {
            setIsScroll(window.scrollY > 10)
        }
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll)
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    return (
        <>
            <header className={`bg-[#7A0F2C]/95 backdrop-blur-md border-b border-[#FFD700]/20 fixed top-0 right-0 left-0 z-40 ${isScroll ? 'shadow-lg' : ''}`}>

                <nav className='max-w-[1400px] mx-auto md:h-[10vh] h-[8vh] text-white px-6 md:px-10 flex justify-between items-center'>

                    {/* LOGO */}
                    <Link to="/" onClick={scrollToTop} className='navbar-logo flex items-center gap-2 group'>
                        <img
                            src="/03.png"
                            alt="Logo"
                            className="h-12 md:h-14 w-auto object-contain"
                        />
                    </Link>

                    {/* DESKTOP MENU */}
                    <ul className='hidden md:flex items-center gap-x-12 text-sm tracking-wider'>

                        {/* HOME */}
                        <li className='relative'>
                            <Link
                                to="/"
                                onClick={scrollToTop}
                                className={`hover:text-[#FFD700] font-semibold ${isActive("/") ? "text-[#FFD700]" : "text-white"}`}
                            >
                                Home
                            </Link>
                            {isActive("/") && (
                                <span className='absolute left-0 -bottom-1 w-full h-[1px] bg-[#FFD700]'></span>
                            )}
                        </li>

                        {/* ABOUT */}
                        <li className='relative'>
                            <Link
                                to="/about"
                                className={`hover:text-[#FFD700] font-semibold ${isActive("/about") ? "text-[#FFD700]" : "text-white"}`}
                            >
                                About Us
                            </Link>
                            {isActive("/about") && (
                                <span className='absolute left-0 -bottom-1 w-full h-[1px] bg-[#FFD700]'></span>
                            )}
                        </li>

                        {/* PROCESS */}
                        <li>
                            <a href="/#process" className='font-semibold text-white hover:text-[#FFD700]'>
                                Process
                            </a>
                        </li>

                        {/* CONTACT */}
                        <li className='relative'>
                            <Link
                                to="/contact"
                                className={`hover:text-[#FFD700] font-semibold ${isActive("/contact") ? "text-[#FFD700]" : "text-white"}`}
                            >
                                Contact Us
                            </Link>
                            {isActive("/contact") && (
                                <span className='absolute left-0 -bottom-1 w-full h-[1px] bg-[#FFD700]'></span>
                            )}
                        </li>

                    </ul>

                    {/* RIGHT SIDE */}
                    <div className='flex items-center gap-x-5'>

                        {/* SEARCH DESKTOP */}
                        <div className="hidden md:flex items-center bg-[#F5E6DA]/10 border border-[#FFD700]/20 rounded-full px-4 py-2 w-[260px]">
                            <input
                                type="text"
                                placeholder="Search products..."
                                className="bg-transparent outline-none text-sm text-white placeholder-white/60 w-full"
                            />
                            <IoSearch className="text-[#FFD700]" />
                        </div>

                        {/* WISHLIST */}
                        <div className='relative text-xl hover:text-[#FFD700] transition cursor-pointer'>
                            <GoHeartFill />
                            {wishlist.length > 0 && (
                                <span className='absolute -top-2 -right-2 bg-[#FFD700] text-black text-[10px] px-1.5 py-[1px] rounded-full font-semibold'>
                                    {wishlist.length}
                                </span>
                            )}
                        </div>

                        {/* CART */}
                        <Link to="/cart" className='relative text-xl hover:text-[#FFD700] transition cursor-pointer'>
                            <HiMiniShoppingBag />
                            {cart.length > 0 && (
                                <span className='absolute -top-2 -right-2 bg-[#FFD700] text-black text-[10px] px-1.5 py-[1px] rounded-full font-semibold'>
                                    {cart.length}
                                </span>
                            )}
                        </Link>

                        {/* MOBILE MENU BUTTON */}
                        <button className='text-xl md:hidden' onClick={toggleMenu}>
                            <TbMenu2 />
                        </button>

                    </div>

                </nav>
            </header>

            {/* 🔥 OVERLAY */}
            {showMenu && (
                <div
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30"
                    onClick={() => setShowMenu(false)}
                />
            )}

            {/* 🔥 MOBILE MENU */}
            <div
                className={`fixed top-0 right-0 h-full w-[75%] max-w-[300px] bg-[#7A0F2C] z-40 flex flex-col gap-y-8 p-8 transform transition-transform duration-300 ${showMenu ? "translate-x-0" : "translate-x-full"
                    }`}
            >

                {/* LINKS */}
                <ul className="flex flex-col gap-8">

                    <li className='relative'>
                        <Link
                            to="/"
                            onClick={() => {
                                scrollToTop();
                                setShowMenu(false);
                            }}
                            className={`font-semibold text-lg ${isActive("/") ? "text-[#FFD700]" : "text-white"}`}
                        >
                            Home
                        </Link>
                        {isActive("/") && (
                            <span className='absolute left-0 -bottom-1 w-full h-[1px] bg-[#FFD700]'></span>
                        )}
                    </li>

                    <li className='relative'>
                        <Link
                            to="/about"
                            onClick={() => setShowMenu(false)}
                            className={`font-semibold text-lg ${isActive("/about") ? "text-[#FFD700]" : "text-white"}`}
                        >
                            About Us
                        </Link>
                        {isActive("/about") && (
                            <span className='absolute left-0 -bottom-1 w-full h-[1px] bg-[#FFD700]'></span>
                        )}
                    </li>

                    <li>
                        <a
                            href="/#process"
                            onClick={() => setShowMenu(false)}
                            className='font-semibold text-lg text-white hover:text-[#FFD700]'
                        >
                            Process
                        </a>
                    </li>

                    <li className='relative'>
                        <Link
                            to="/contact"
                            onClick={() => setShowMenu(false)}
                            className={`font-semibold text-lg ${isActive("/contact") ? "text-[#FFD700]" : "text-white"}`}
                        >
                            Contact Us
                        </Link>
                        {isActive("/contact") && (
                            <span className='absolute left-0 -bottom-1 w-full h-[1px] bg-[#FFD700]'></span>
                        )}
                    </li>

                </ul>

                {/* SEARCH */}
                <div className="flex items-center bg-[#F5E6DA]/10 border border-[#FFD700]/20 rounded-full px-4 py-2">
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="bg-transparent outline-none text-sm text-white placeholder-white/60 w-full"
                    />
                    <IoSearch className="text-[#FFD700]" />
                </div>

            </div>
        </>
    )
}

export default Navbar;