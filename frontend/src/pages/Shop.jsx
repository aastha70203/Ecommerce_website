import { useProducts } from "../context/ProductContext";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import ShopSidebar from "../components/ShopSidebar";
import SearchBar from "../components/SearchBar";

export default function Shop() {
  const { products, loading } = useProducts();

  if (loading) {
    return (
      <div className="p-10 text-center text-stone-500">
        Loading products...
      </div>
    );
  }

  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const qParam = searchParams.get("q") || "";

  const displayedProducts = products.filter((p) => {
    // 1. Filter by category
    if (categoryParam && categoryParam !== "all" && p.category !== categoryParam) {
      return false;
    }

    // 2. Filter by search query
    if (qParam) {
      const q = qParam.trim().toLowerCase();
      const name = p.name.toLowerCase();
      const cat = p.category.toLowerCase();
      const keywords = (p.keywords || []).join(" ").toLowerCase();
      
      if (!name.includes(q) && !cat.includes(q) && !keywords.includes(q)) {
        return false;
      }
    }

    return true;
  });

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
          {displayedProducts.length === 0 ? (
            <p className="text-stone-500">
              No products found.
            </p>
          ) : (
            displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>
      </main>
    </div>
  );
}
