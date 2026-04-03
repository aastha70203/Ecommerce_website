import { Routes, Route } from "react-router-dom";

/* Layout */
import Navbar from "./components/Navbar";
import CartDrawer from "./components/CartDrawer";

/* Pages */
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import ProductDetail from "./pages/ProductDetail";
import Checkout from "./pages/Checkout";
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

  return (
    <>
      {/* NAVBAR */}
      <Navbar />

      {/* CART DRAWER */}
      <CartDrawer open={cartOpen} close={closeCart} />

      {/* ROUTES */}
      <Routes>
        {/* Main */}
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/checkout" element={<Checkout />} />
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
