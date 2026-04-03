import { Link, useLocation } from "react-router-dom";

export default function Success() {
  const location = useLocation();
  const addressDetails = location.state;

  const today = new Date();
  const deliveryDate = new Date(today);
  deliveryDate.setDate(deliveryDate.getDate() + 5);
  
  const formattedDate = deliveryDate.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="p-10 text-center">
      <h1 className="text-3xl font-bold mb-4">
        🎉 Order Placed Successfully!
      </h1>
      <p className="mb-2">
        Thank you for shopping with us. Your order is confirmed!
      </p>
      <p className="font-medium text-emerald-600 mb-6">
        Expected Delivery: {formattedDate}
      </p>
      {addressDetails && (
        <div className="bg-stone-100 p-4 rounded-lg inline-block text-left mb-6 max-w-sm w-full">
          <h3 className="font-semibold mb-2 text-stone-800">Shipping to:</h3>
          <p className="text-sm text-stone-600">{addressDetails.name}</p>
          <p className="text-sm text-stone-600">{addressDetails.address}</p>
          <p className="text-sm text-stone-600">{addressDetails.city}, {addressDetails.pincode}</p>
        </div>
      )}
      <div>
        <Link
          to="/"
          className="underline text-lg text-black"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
