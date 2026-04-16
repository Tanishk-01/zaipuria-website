import { createContext, useState, useContext, useEffect } from "react";

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {

  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  // 🔁 Persist in localStorage
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    const storedWishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

    setCart(storedCart);
    setWishlist(storedWishlist);
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [cart, wishlist]);

  // 🛒 Add to Cart
  const addToCart = (newItem) => {
  setCart((prev) => {
    const existing = prev.find((item) => item.id === newItem.id);

    if (existing) {
      return prev.map((item) =>
        item.id === newItem.id
          ? { ...item, quantity: item.quantity + (newItem.quantity || 1) }
          : item
      );
    }

    return [
      ...prev,
      {
        ...newItem,
        quantity: newItem.quantity || 1, // ✅ ALWAYS SAFE
      },
    ];
  });
};

  // Increase quantity
const increaseQty = (id) => {
  setCart(prev =>
    prev.map(item =>
      item.id === id
        ? { ...item, quantity: (item.quantity || 1) + 1 }
        : item
    )
  );
};

  // Decrease quantity
  const decreaseQty = (id) => {
  setCart(prev =>
    prev.map(item =>
      item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity - 1) } // ✅ never below 1
        : item
    )
  );
};

  // ❌ Remove from Cart
  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  // ❤️ Wishlist Toggle
  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) {
        return prev.filter(item => item.id !== product.id);
      } else {
        return [...prev, product];
      }
    });
  };

  return (
    <ShopContext.Provider value={{
      cart,
      wishlist,
      addToCart,
      removeFromCart,
      toggleWishlist,
      increaseQty,
      decreaseQty
    }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => useContext(ShopContext);