import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  const imageBasePath = "/src/assets/products/";

  return (
    <div
      className="border border-pink-100 rounded-2xl p-6 bg-white shadow hover:shadow-lg transition cursor-pointer"
      onClick={() => (window.location.href = `/product/${product.id}`)}
    >
      <img
        src={imageBasePath + product.images[0]}
        className="h-56 sm:h-64 md:h-72 w-full object-cover rounded-xl mb-4"
      />

      <h3 className="font-semibold mb-2">{product.name}</h3>
      <p className="text-gray-600 mb-4">₹{product.price}</p>

      <div
        className="flex items-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex border rounded-lg overflow-hidden">
          <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-3">−</button>
          <span className="px-3">{qty}</span>
          <button onClick={() => setQty(qty + 1)} className="px-3">+</button>
        </div>

        <button
          onClick={() => addToCart(product, qty)}
          className="flex-1 bg-pink-300 py-3 rounded-lg hover:bg-emerald-200"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
