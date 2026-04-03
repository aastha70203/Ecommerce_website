import { useProducts } from "../context/ProductContext";

export default function FilterSidebar() {
  const { category, setCategory } = useProducts();

  const categories = ["all", "Accessories", "Toys"];

  return (
    <div className="mb-6">
      <h3 className="font-semibold mb-2">Category</h3>
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => setCategory(cat)}
          className={`block mb-2 ${
            category === cat ? "font-bold underline" : ""
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
