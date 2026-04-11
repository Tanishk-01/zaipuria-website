import React from 'react'
import Home from './components/Home/Home';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Jwellery from './components/Jwellery/Jwellery';
import Suits from './components/Suits/Suits';
import Bags from './components/Bags/Bags';
import Footwear from './components/Footwear/Footwear';
import AllProducts from './components/AllProducts/AllProducts';
import Layout from './components/Layout/Layout';
import Cart from './components/Cart/Cart';
import About from './components/About/About';
import Contact from './components/Contact/Contact';
import ProductDetail from "./pages/ProductDetail";


const App = () => {

  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />
        },
        {
          path: "/jwellery",
          element: <Jwellery />
        },
        {
          path: "/suits",
          element: <Suits />
        },
        {
          path: "/bags",
          element: <Bags />
        },
        {
          path: "/footwear",
          element: <Footwear />
        },
        {
          path: "/allproducts",
          element: <AllProducts />
        },
        {
          path: "/cart",
          element: <Cart />
        },
        {
          path: "/about",
          element: <About />
        },
        {
          path: "/contact",
          element: <Contact />
        },
        {
          path: "/product/:id",
          element: <ProductDetail />
        }

      ]
    },

  ]);


  return (
    <RouterProvider router={router} />
  );
}

export default App;
