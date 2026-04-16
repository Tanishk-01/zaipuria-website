import React from 'react'
import Navbar from '../Navbar/Navbar'
import { Outlet } from 'react-router-dom'
import Footer from '../Footer/Footer'
import ScrollToTop from '../ScrollToTop/ScrollToTop'
import { Toaster } from "react-hot-toast";

const Layout = () => {
  return (
    <div>

      {/* 🔥 GLOBAL TOASTER */}
      <Toaster 
        position="top-center"
        toastOptions={{
          style: {
            background: "#9c2142",
            color: "#fff",
            borderRadius: "10px",
            fontSize: "14px",
            padding: "10px 16px",
          },
        }}
      />

      <ScrollToTop />
      <Navbar />
      <Outlet />
      <Footer />

    </div>
  )
}

export default Layout