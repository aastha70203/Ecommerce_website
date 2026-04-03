import { createContext, useContext, useEffect, useState } from "react";
import { getAllProducts } from "../services/productService";

const ProductContext = createContext();

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const data = getAllProducts(); // ✅ synchronous
    setProducts(data);
    setLoading(false);
  }, []);

  return (
    <ProductContext.Provider value={{ products, loading }}>
      {children}
    </ProductContext.Provider>
  );
}

export const useProducts = () => useContext(ProductContext);
