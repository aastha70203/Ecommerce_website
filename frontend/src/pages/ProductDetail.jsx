import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { getProductById } from "../services/productService";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [activeImage, setActiveImage] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      const data = await getProductById(Number(id));
      setProduct(data);
      setActiveImage(data?.images?.[0]);
    }
    fetchProduct();
  }, [id]);

  if (!product) {
    return <div className="p-10 text-center">Loading...</div>;
  }

  const imageBasePath = "/src/assets/products/";

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        
        {/* IMAGE SECTION */}
        <div>
          {/* MAIN IMAGE */}
          <div className="rounded-2xl overflow-hidden border border-pink-100 bg-white mb-4">
            <img
              src={imageBasePath + activeImage}
              alt={product.name}
              className="w-full h-[480px] object-cover"
            />
          </div>

          {/* THUMBNAILS */}
          <div className="flex gap-3">
            {product.images.map((img) => (
              <img
                key={img}
                src={imageBasePath + img}
                alt={product.name}
                onClick={() => setActiveImage(img)}
                className={`w-20 h-20 object-cover rounded-lg cursor-pointer border ${
                  activeImage === img
                    ? "border-pink-300"
                    : "border-pink-100"
                }`}
              />
            ))}
          </div>
        </div>

        {/* DETAILS */}
        <div>
          <h1 className="text-3xl font-bold mb-4">
            {product.name}
          </h1>

          <p className="text-xl font-semibold mb-6">
            ₹{product.price}
          </p>

          <p className="text-gray-600 mb-8">
            Handmade crochet product crafted with premium yarns.
            Perfect for gifting or personal use.
          </p>

          <button
            onClick={() => addToCart(product)}
            className="bg-pink-200 px-8 py-4 rounded-lg hover:bg-emerald-200 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
