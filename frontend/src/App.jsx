import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

/* Layout */
import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";

/* Pages */
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Checkout from "./pages/Checkout";
import Success from "./pages/Success";
import Search from "./pages/Search";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

/* Footer Pages */
import About from "./pages/About";
import Terms from "./pages/Terms";
import Privacy from "./pages/Privacy";
import Contact from "./pages/Contact";
import Returns from "./pages/Returns";
import Replacement from "./pages/Replacement";
import Shipping from "./pages/Shipping";

/* Context */
import { useCart } from "./context/CartContext";

export default function App() {
  const { cartOpen, closeCart } = useCart();
  const [loading, setLoading] = useState(true);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    // Lock scroll while loading to prevent scrolling in background
    document.body.style.overflow = 'hidden';
    
    // Hold the splash screen for 400ms, then trigger slide up
    const timer = setTimeout(() => {
      setClosing(true);
      
      // Wait for the animation duration (1500ms) before completely unmounting
      setTimeout(() => {
        setLoading(false);
        document.body.style.overflow = 'unset';
      }, 1500); 
    }, 400); 
    
    return () => {
      clearTimeout(timer);
      document.body.style.overflow = 'unset';
    };
  }, []);

  return (
    <>
      {/* PREMIUM SPLASH SCREEN */}
      {loading && (
        <div 
          className={`fixed inset-0 z-[100] flex items-center justify-center transition-colors duration-[1500ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
            closing ? "bg-amber-50/0 pointer-events-none" : "bg-amber-50"
          }`}
        >
          <h1 
            className={`font-bold transform transition-all duration-[1500ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
              closing 
                ? "text-xl text-stone-800 -translate-y-[calc(50vh-28px)]" 
                : "text-4xl md:text-5xl text-gray-900 translate-y-0"
            }`}
          >
            Yarnify
          </h1>
        </div>
      )}
      {/* NAVBAR */}
      <Navbar loading={loading} />

      {/* CART DRAWER */}
      <CartDrawer open={cartOpen} close={closeCart} />

      {/* ROUTES */}
      <Routes>
        {/* Main */}
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<Success />} />
        <Route path="/search" element={<Search />} />

        {/* Auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Footer / Info Pages */}
        <Route path="/about" element={<About />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/returns" element={<Returns />} />
        <Route path="/replacement" element={<Replacement />} />
        <Route path="/shipping" element={<Shipping />} />
      </Routes>
    </>
  );
}
