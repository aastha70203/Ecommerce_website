import express from "express";
import cors from "cors";

/* ROUTES */
import authRoutes from "./routes/authRoutes.js";
import testRoutes from "./routes/testRoutes.js";
import productRoutes from "./routes/productRoutes.js";


const app = express();

/* =======================
   GLOBAL MIDDLEWARE
======================= */

// Allow frontend to access backend
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true
  })
);

// Parse JSON bodies
app.use(express.json());

/* =======================
   ROUTES
======================= */

// Health check
app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Yarnify API running 🚀"
  });
});

// Auth (login / register)
app.use("/api/auth", authRoutes);

// Test protected & admin routes
app.use("/api/test", testRoutes);
// Product routes
app.use("/api/products", productRoutes);

/* =======================
   ERROR HANDLING
======================= */

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    message: "Route not found"
  });s
});



export default app;
