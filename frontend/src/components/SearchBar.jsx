import { useProducts } from "../context/ProductContext";

export default function SearchBar() {
  const { search, setSearch } = useProducts();

  return (
    <input
      type="text"
      placeholder="Search products..."
      value={search}
      onChange={e => setSearch(e.target.value)}
      className="w-full p-3 border rounded mb-4"
    />
  );
}
