import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);

  const imageBasePath = "/src/assets/products/";

  return (
    <div
      className="border border-rose-100 rounded-2xl p-6 bg-white shadow hover:shadow-lg transition cursor-pointer"
      onClick={() => (window.location.href = `/product/${product.id}`)}
    >
      <img
        src={imageBasePath + product.images[0]}
        className="h-56 sm:h-64 md:h-72 w-full object-cover rounded-xl mb-4"
      />

      <h3 className="font-semibold mb-2">{product.name}</h3>
      <p className="text-stone-600 mb-4">₹{product.price}</p>

      <div
        className="flex items-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex border rounded-lg overflow-hidden border-gray-300">
          <button onClick={() => setQty(Math.max(1, qty - 1))} className="px-4 py-3 hover:bg-stone-50">−</button>
          <span className="px-4 flex items-center bg-stone-50">{qty}</span>
          <button onClick={() => setQty(qty + 1)} className="px-4 py-3 hover:bg-stone-50">+</button>
        </div>

        <button
          onClick={() => addToCart(product, qty)}
          className="flex-1 bg-rose-300 py-3 rounded-lg hover:bg-rose-400"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
