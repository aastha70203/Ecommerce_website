import ProductCard from "./ProductCard";
import { useProducts } from "../context/ProductContext";

export default function BestSellers() {
  const { products } = useProducts();

  return (
    <section className="bg-white max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold text-stone-800 mb-10">
        Best Sellers
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {products.slice(0, 12).map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
