// routes/adminRoutes.js
const express = require("express");
const router = express.Router();
const Product = require("../models/Product");
// const Order = require("../models/Order");
const { protect, adminOnly } = require("../middleware/authMiddleware");

// Create product
router.post("/products", protect, adminOnly, async (req, res) => {
  try {
    const newProduct = await Product.create(req.body);
    res.json(newProduct);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get all products
router.get("/products", protect, adminOnly, async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// Edit product
router.put("/products/:id", protect, adminOnly, async (req, res) => {
  const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(updated);
});

// Delete product
router.delete("/products/:id", protect, adminOnly, async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: "Product deleted" });
});

// Orders
// router.get("/orders", protect, adminOnly, async (req, res) => {
//   const orders = await Order.find().populate("user").populate("products");
//   res.json(orders);
// });

module.exports = router;
