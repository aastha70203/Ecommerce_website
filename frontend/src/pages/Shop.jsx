import { useProducts } from "../context/ProductContext";
import ProductCard from "../components/ProductCard";
import ShopSidebar from "../components/ShopSidebar";
import SearchBar from "../components/SearchBar";

export default function Shop() {
  const { products, loading } = useProducts();

  if (loading) {
    return (
      <div className="p-10 text-center text-gray-500">
        Loading products...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 flex gap-10">
      
      {/* LEFT SIDEBAR */}
      <aside className="w-1/5 hidden md:block">
        <ShopSidebar />
      </aside>

      {/* RIGHT CONTENT */}
      <main className="flex-1">
        {/* SEARCH */}
        <div className="mb-8">
          <SearchBar />
        </div>

        {/* PRODUCT GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {products.length === 0 ? (
            <p className="text-gray-500">
              No products found.
            </p>
          ) : (
            products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>
      </main>
    </div>
  );
}
