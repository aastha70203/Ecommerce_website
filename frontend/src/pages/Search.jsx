import { useState } from "react";
import { useProducts } from "../context/ProductContext";
import ProductCard from "../components/ProductCard";

export default function Search() {
  const { products } = useProducts();
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  const filteredProducts = products.filter((product) => {
    if (!q) return false;

    const name = product.name.toLowerCase();
    const category = product.category.toLowerCase();
    const keywords = (product.keywords || []).join(" ").toLowerCase();

    return (
      name.includes(q) ||
      category.includes(q) ||
      keywords.includes(q)
    );
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-bold mb-6">
        Search Products
      </h1>

      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search for products, gifts, occasions..."
        className="w-full border border-rose-200 rounded-lg px-4 py-3 mb-8 focus:outline-none focus:ring-2 focus:ring-rose-300"
      />

      {q && filteredProducts.length === 0 && (
        <p className="text-stone-500">
          No products found.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
