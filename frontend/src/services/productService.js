import products from "../data/products";

export const getAllProducts = () => {
  return products;
};

export const getProductById = (id) => {
  return products.find((p) => p.id === Number(id));
};

export const getProductsByCategory = (category) => {
  return products.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );
};
