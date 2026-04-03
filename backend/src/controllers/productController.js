import Product from "../models/Product.js";

/* -------- GET ALL PRODUCTS (PUBLIC) -------- */
export const getProducts = async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch products" });
  }
};

/* -------- GET PRODUCT BY ID (PUBLIC) -------- */
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch product" });
  }
};

/* -------- CREATE PRODUCT (ADMIN ONLY) -------- */
export const createProduct = async (req, res) => {
  try {
    const { name, price, category, images, keywords, stock } = req.body;

    if (!name || !price || !category) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const product = await Product.create({
      name,
      price,
      category,
      images,
      keywords,
      stock
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: "Failed to create product" });
  }
};
