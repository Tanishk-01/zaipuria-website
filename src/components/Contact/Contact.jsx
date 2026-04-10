import React from "react";
import { motion } from "framer-motion";
import bgImg from "../../assets/contactbackground.png";

const fadeIn = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut"
    }
  }
};

const Contact = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 sm:px-6">

      {/* 🔥 BACKGROUND */}
      <img
        src={bgImg}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* 🔥 DARK OVERLAY */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      {/* 🔥 CONTENT */}
      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="show"
        className="relative z-10 w-full max-w-[500px]"
      >

        {/* 🟡 GLASS CARD */}
        <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-3xl p-6 sm:p-8 shadow-[0_20px_80px_rgba(0,0,0,0.5)]">

          {/* 🟡 HEADING */}
          <div className="text-center mb-8">
            <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
              Let’s Connect
            </h2>
            <p className="text-sm text-white/70 mt-2">
              We’d love to hear from you.
            </p>
          </div>

          {/* 🟡 FORM */}
          <form className="space-y-5">

            {/* INPUT */}
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-white/50 outline-none border border-white/20 
              focus:border-[#9c2142] focus:ring-2 focus:ring-[#9c2142]/40 focus:bg-white/25 
              transition-all duration-300"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-white/50 outline-none border border-white/20 
              focus:border-[#9c2142] focus:ring-2 focus:ring-[#9c2142]/40 focus:bg-white/25 
              transition-all duration-300"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full p-3 rounded-xl bg-white/20 text-white placeholder-white/50 outline-none border border-white/20 
              focus:border-[#9c2142] focus:ring-2 focus:ring-[#9c2142]/40 focus:bg-white/25 
              transition-all duration-300 resize-none"
            />

            {/* BUTTON */}
            <button
              className="w-full py-3 rounded-full bg-[#9c2142] text-white font-medium 
              hover:brightness-110 hover:shadow-[0_10px_30px_rgba(156,33,66,0.5)] 
              active:scale-95 transition-all duration-300"
            >
              Send Message
            </button>
          </form>

          {/* 🟡 CONTACT INFO */}
          <div className="mt-8 text-center text-xs text-white/70 space-y-1">
            <p>📍 Jaipur, India</p>
            <p>📧 support@zaipuria.com</p>
            <p>📞 +91 98765 43210</p>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

export default Contact;