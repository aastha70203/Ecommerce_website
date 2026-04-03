import { useNavigate, useLocation } from "react-router-dom";
import { ShoppingCart, Search, User } from "lucide-react";
import { useState, useRef } from "react";
import { useCart } from "../context/CartContext";

const categories = ["Accessories", "Toys", "Home Decor", "Wearables", "Gifts"];

export default function Navbar({ loading }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { cartItems, setCartOpen } = useCart();
  const [showShop, setShowShop] = useState(false);
  const closeTimeout = useRef(null);

  const scrollTo = (id) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 200);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openMenu = () => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setShowShop(true);
  };

  const closeMenu = () => {
    closeTimeout.current = setTimeout(() => setShowShop(false), 250);
  };

  return (
    <nav className="sticky top-0 z-40 bg-amber-50 border-b border-rose-100">
      <div className="max-w-7xl mx-auto px-4 py-3 grid grid-cols-3 items-center">
        
        <div className="hidden md:flex gap-6 text-sm font-medium">
          <button onClick={() => scrollTo("hero")}>Home</button>

          <div onMouseEnter={openMenu} onMouseLeave={closeMenu} className="relative">
            <button>Shop</button>
            {showShop && (
              <div className="absolute top-10 bg-white rounded-xl shadow w-52">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => navigate(`/shop?category=${cat}`)}
                    className="block w-full px-5 py-3 hover:bg-rose-50 text-left"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button onClick={() => scrollTo("about")}>About Us</button>
        </div>

        <div
          className={`text-center font-bold text-xl cursor-pointer ${loading ? 'opacity-0' : 'opacity-100'}`}
          onClick={() => scrollTo("hero")}
        >
          Yarnify
        </div>

        <div className="flex justify-end items-center gap-6">
          <Search onClick={() => navigate("/search")} className="cursor-pointer" />

          <div className="relative">
            <ShoppingCart
              className="cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                setCartOpen(true);
              }}
            />
            {cartItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-rose-400 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartItems.length}
              </span>
            )}
          </div>

          <User onClick={() => navigate("/login")} className="cursor-pointer" />
        </div>
      </div>
    </nav>
  );
}
