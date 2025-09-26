// routes/orderRoutes.js
const express = require("express");
const router = express.Router();
const Order = require("../models/orders");
const { protect } = require("../middleware/authMiddleware");

// Create Order (user must be logged in)
router.post("/", protect, async (req, res) => {
  try {
    const { items, totalAmount, address } = req.body;

    const newOrder = new Order({
      user: req.user._id,  // ✅ Take user from token
      items,
      totalAmount,
      address,
    });

    await newOrder.save();
    res.status(201).json(newOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all orders of logged-in user
router.get("/myorders", protect, async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
