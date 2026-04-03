import { useSearchParams } from "react-router-dom";

const categories = [
  { label: "All", value: "all" },
  { label: "🧵 Accessories", value: "Accessories" },
  { label: "🧸 Toys", value: "Toys" },
  { label: "🏡 Home Decor", value: "Home Decor" },
  { label: "🧣 Wearables", value: "Wearables" },
  { label: "🎁 Gifts", value: "Gifts" },
];

export default function ShopSidebar() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") || "all";

  const handleCategoryClick = (category) => {
    if (category === "all") {
      searchParams.delete("category");
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category });
    }
  };

  return (
    <aside className="bg-pink-50 rounded-3xl p-6 shadow-md">
      <h3 className="text-lg font-semibold text-gray-800 mb-6">
        ✨ Categories
      </h3>

      <div className="flex flex-col gap-3">
        {categories.map((cat) => {
          const isActive = cat.value === activeCategory;

          return (
            <button
              key={cat.value}
              onClick={() => handleCategoryClick(cat.value)}
              className={`flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium transition-all duration-200
                ${
                  isActive
                    ? "bg-pink-200 text-gray-800 shadow-sm scale-[1.02]"
                    : "bg-white text-gray-600 hover:bg-pink-100 hover:text-gray-800 hover:scale-[1.02]"
                }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>
    </aside>
  );
}
