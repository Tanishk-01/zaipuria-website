import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import products from "../components/ProductList/ProductList";
import { useShop } from "../context/ShopContext";
import Cards from "../components/Cards/Cards";
import toast from "react-hot-toast";
import {
    FaHeart,
    FaShieldAlt,
    FaTruck,
    FaUndo,
    FaCheckCircle,
} from "react-icons/fa";

const ProductDetail = () => {
    const { id } = useParams();
    const product = products.find((p) => p.id === Number(id));

    const { addToCart, toggleWishlist, wishlist } = useShop();

    const [quantity, setQuantity] = useState(1);

    const isLiked = wishlist.some((item) => item.id === product?.id);

    // ✅ Reset quantity when product changes
    useEffect(() => {
        setQuantity(1);
    }, [id]);

    if (!product) {
        return <div className="text-center mt-32">Product not found</div>;
    }

    // 🎯 Recommended Products
    const [recommended, setRecommended] = useState([]);

    useEffect(() => {
        const filtered = products.filter((p) => p.id !== product.id);
        const shuffled = [...filtered].sort(() => 0.5 - Math.random());
        setRecommended(shuffled.slice(0, 3));
    }, [product]);

    // ✅ FIXED ADD TO CART WITH TOAST
    const handleAddToCart = () => {
        addToCart({
            ...product,
            quantity,
        });

        toast.success("Added to cart 🛒", {
            id: "cart-toast", // prevent spam
            style: {
                background: "#7A0F2C",
                color: "#fff",
                borderRadius: "10px",
                padding: "10px 16px",
            },
            iconTheme: {
                primary: "#FFD700",
                secondary: "#7A0F2C",
            },
        });
    };

    return (
        <div className="bg-gradient-to-br from-[#fdf7f9] via-[#f8eef2] to-[#fdf7f9] min-h-screen pt-28 pb-16 px-4 sm:px-6">

            <div className="max-w-[1200px] mx-auto">

                {/* 🔥 MAIN SECTION */}
                <div className="grid md:grid-cols-2 gap-10 items-start">

                    {/* 🖼 IMAGE */}
                    <div className="rounded-2xl overflow-hidden bg-white shadow-sm">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-[350px] sm:h-[450px] md:h-[500px] object-cover transition-transform duration-500 hover:scale-105"
                        />
                    </div>

                    {/* 🟡 DETAILS */}
                    <div className="bg-white/40 backdrop-blur-xl border border-white/30 rounded-2xl p-6 sm:p-8 shadow-md">

                        <h1 className="text-2xl sm:text-3xl font-semibold text-[#7A0F2C] leading-tight">
                            {product.name}
                        </h1>

                        <p className="text-xl font-bold text-zinc-900 mt-3">
                            ₹{product.price}
                        </p>

                        {/* 🧾 TRUST BADGES */}
                        <div className="grid grid-cols-2 gap-3 mt-5 text-sm text-zinc-600">
                            <p className="flex items-center gap-2">
                                <FaCheckCircle className="text-[#9c2142]" /> Premium Quality
                            </p>
                            <p className="flex items-center gap-2">
                                <FaShieldAlt className="text-[#9c2142]" /> Authentic Design
                            </p>
                            <p className="flex items-center gap-2">
                                <FaTruck className="text-[#9c2142]" /> Free Shipping
                            </p>
                            <p className="flex items-center gap-2">
                                <FaUndo className="text-[#9c2142]" /> Easy Returns
                            </p>
                        </div>

                        {/* 🔢 QUANTITY */}
                        <div className="flex items-center gap-4 mt-6">
                            <button
                                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                                disabled={quantity === 1}
                                className={`w-9 h-9 flex items-center justify-center rounded-full transition active:scale-90
    ${quantity === 1
                                        ? "bg-zinc-200 text-zinc-400 cursor-not-allowed"
                                        : "bg-[#9c2142]/10 text-[#9c2142] hover:bg-[#9c2142] hover:text-white"
                                    }
  `}
                            >
                                -
                            </button>

                            <span className="font-medium text-lg">{quantity}</span>

                            <button
                                onClick={() => setQuantity((q) => q + 1)}
                                className="w-9 h-9 flex items-center justify-center rounded-full bg-[#9c2142]/10 text-[#9c2142] hover:bg-[#9c2142] hover:text-white transition active:scale-90"
                            >
                                +
                            </button>
                        </div>

                        {/* 🛒 CTA */}
                        <div className="flex items-center gap-4 mt-6">

                            <button
                                onClick={handleAddToCart} // ✅ FIXED HERE
                                className="flex-1 py-3 rounded-full bg-[#9c2142] text-white font-medium shadow-md hover:shadow-lg hover:brightness-110 active:scale-95 transition"
                            >
                                Add to Cart
                            </button>

                            <button
                                onClick={() => toggleWishlist(product)}
                                className={`w-12 h-12 flex items-center justify-center rounded-full border transition ${isLiked
                                        ? "bg-[#9c2142] text-white border-[#9c2142]"
                                        : "border-[#9c2142] text-[#9c2142]"
                                    }`}
                            >
                                <FaHeart />
                            </button>

                        </div>

                        {/* ⚡ URGENCY */}
                        <p className="text-xs text-[#9c2142] mt-3">
                            Only a few pieces left
                        </p>

                        {/* DIVIDER */}
                        <div className="my-6 h-[1px] bg-zinc-200"></div>

                        {/* 📦 DESCRIPTION */}
                        <div>
                            <h3 className="text-lg font-semibold text-zinc-800 mb-2">
                                Product Details
                            </h3>
                            <p className="text-sm text-zinc-600 leading-relaxed">
                                Crafted with precision and inspired by traditional artistry,
                                this product blends heritage with modern aesthetics. Each piece
                                is designed to offer timeless elegance, comfort, and a premium
                                feel that complements your everyday lifestyle.
                            </p>
                        </div>

                    </div>
                </div>

                {/* 🔥 RECOMMENDED */}
                <div className="mt-16">
                    <h2 className="text-2xl font-semibold text-[#7A0F2C] mb-6">
                        You Might Also Like
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {recommended.map((item) => (
                            <Cards key={item.id} {...item} />
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ProductDetail;