import { useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";

export default function SearchBar() {
  const [searchParams, setSearchParams] = useSearchParams();
  const search = searchParams.get("q") || "";

  const handleSearch = (e) => {
    const val = e.target.value;
    if (val) {
      searchParams.set("q", val);
    } else {
      searchParams.delete("q");
    }
    setSearchParams(searchParams, { replace: true });
  };

  return (
    <div className="relative">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 w-5 h-5" />
      <input
        type="text"
        placeholder="Search for products..."
        value={search}
        onChange={handleSearch}
        className="w-full pl-12 pr-5 py-3 border border-rose-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-rose-300 transition-all bg-white"
      />
    </div>
  );
}
