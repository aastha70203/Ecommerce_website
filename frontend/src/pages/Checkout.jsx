import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cartItems, updateQuantity, clearCart } = useCart();
  const navigate = useNavigate();

  // Totals
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shipping = subtotal > 0 ? 99 : 0;
  const total = subtotal + shipping;

  // Empty cart guard
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
        <div className="bg-white p-8 rounded-xl shadow text-center">
          <h2 className="text-xl font-semibold mb-2">
            Your cart is empty
          </h2>
          <p className="text-gray-500">
            Add items before proceeding to checkout.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
        {/* ORDER SUMMARY */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h1 className="text-xl font-bold mb-4">
            Order Summary
          </h1>

          {cartItems.map(item => (
            <div
              key={item.id}
              className="flex justify-between items-center border-b py-3"
            >
              <div>
                <h3 className="font-medium text-sm md:text-base">
                  {item.name}
                </h3>
                <p className="text-gray-500 text-sm">
                  ₹{item.price}
                </p>
              </div>

              <input
                type="number"
                min="1"
                value={item.quantity}
                onChange={e =>
                  updateQuantity(item.id, Number(e.target.value))
                }
                className="w-16 border rounded px-2 py-1 text-sm"
              />
            </div>
          ))}

          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal}</span>
            </div>

            <div className="flex justify-between">
              <span>Shipping</span>
              <span>₹{shipping}</span>
            </div>

            <div className="flex justify-between font-semibold text-base border-t pt-3">
              <span>Total</span>
              <span>₹{total}</span>
            </div>
          </div>
        </div>

        {/* SHIPPING DETAILS */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h2 className="text-xl font-bold mb-4">
            Shipping Details
          </h2>

          <form
            className="space-y-4"
            onSubmit={e => {
              e.preventDefault();
              clearCart();
              navigate("/success");
            }}
          >
            <input
              type="text"
              placeholder="Full Name"
              required
              className="w-full border rounded-lg p-3 text-sm"
            />

            <input
              type="text"
              placeholder="Address"
              required
              className="w-full border rounded-lg p-3 text-sm"
            />

            <input
              type="text"
              placeholder="City"
              required
              className="w-full border rounded-lg p-3 text-sm"
            />

            <input
              type="text"
              placeholder="Pincode"
              required
              className="w-full border rounded-lg p-3 text-sm"
            />

            <button
              type="submit"
              className="w-full bg-black text-white py-3 rounded-lg text-sm hover:bg-gray-800 transition"
            >
              Place Order
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
