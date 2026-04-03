import { Link } from "react-router-dom";

export default function Success() {
  return (
    <div className="p-10 text-center">
      <h1 className="text-3xl font-bold mb-4">
        🎉 Order Placed Successfully!
      </h1>
      <p className="mb-6">
        Thank you for shopping with us.
      </p>
      <Link
        to="/"
        className="underline text-lg"
      >
        Continue Shopping
      </Link>
    </div>
  );
}
