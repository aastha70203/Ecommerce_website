import { X, Minus, Plus } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function CartDrawer() {
  const { cartOpen, closeCart, cartItems, updateQty } = useCart();
  const navigate = useNavigate();

  if (!cartOpen) return null;

  const imageBasePath = "/src/assets/products/";
  const subtotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <>
      <div className="fixed inset-0 bg-black/30 z-40" onClick={closeCart} />

      <aside className="fixed right-0 top-0 h-full w-full sm:w-[420px] bg-white z-50 flex flex-col">
        <div className="flex justify-between p-4 border-b">
          <h2 className="font-semibold">Your Cart</h2>
          <X onClick={closeCart} className="cursor-pointer" />
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cartItems.map((item) => (
            <div key={item.id} className="flex gap-4 border-b pb-4">
              <img
                src={imageBasePath + item.images[0]}
                className="w-20 h-20 rounded-lg object-cover"
              />
              <div className="flex-1">
                <p className="text-sm font-medium">{item.name}</p>
                <p className="text-sm text-stone-500">₹{item.price}</p>
                <div className="flex gap-2 mt-2">
                  <button onClick={() => updateQty(item.id, item.qty - 1)}><Minus size={14} /></button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)}><Plus size={14} /></button>
                </div>
              </div>
              <p>₹{item.price * item.qty}</p>
            </div>
          ))}
        </div>

        <div className="p-4 border-t">
          <div className="flex justify-between mb-4">
            <span>Subtotal</span>
            <span>₹{subtotal}</span>
          </div>
          <button
            onClick={() => {
              closeCart();
              navigate("/checkout");
            }}
            className="w-full bg-rose-300 py-3 rounded-lg hover:bg-rose-400"
          >
            Checkout
          </button>
        </div>
      </aside>
    </>
  );
}
