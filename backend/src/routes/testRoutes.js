import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { adminOnly } from "../middleware/adminMiddleware.js";

const router = express.Router();

// Logged-in users only
router.get("/protected", protect, (req, res) => {
  res.json({
    message: "Protected route accessed",
    user: req.user
  });
});

// Admin only
router.get("/admin", protect, adminOnly, (req, res) => {
  res.json({
    message: "Admin route accessed"
  });
});

export default router;
