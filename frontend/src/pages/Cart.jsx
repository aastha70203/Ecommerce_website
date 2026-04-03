import { useCart } from "../context/CartContext";
import { Link } from "react-router-dom";

export default function Cart() {
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="p-6 text-center">
        <p>Your cart is empty.</p>
        <Link to="/" className="underline">
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>

      {cartItems.map(item => (
        <div
          key={item.id}
          className="flex justify-between items-center mb-4 border-b pb-4"
        >
          <div>
            <h2 className="font-semibold">{item.name}</h2>
            <p>₹{item.price}</p>
          </div>

          <input
            type="number"
            min="1"
            value={item.quantity}
            onChange={e =>
              updateQuantity(item.id, Number(e.target.value))
            }
            className="w-16 border px-2"
          />

          <button
            onClick={() => removeFromCart(item.id)}
            className="text-red-600"
          >
            Remove
          </button>
        </div>
      ))}

      <Link
        to="/checkout"
        className="block mt-6 bg-black text-white py-3 text-center rounded"
      >
        Proceed to Checkout
      </Link>
    </div>
  );
}
