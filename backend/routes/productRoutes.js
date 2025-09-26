// routes/productRoutes.js
const express = require("express");
const multer = require("multer");
const Product = require("../models/Product");
const router = express.Router();

// Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

// Add product
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const { name, price, description, size } = req.body;
    const image = req.file
      ? `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}` // full URL
      : "";

    const newProduct = new Product({ name, price, description, size, image });
    await newProduct.save();

    res.status(201).json(newProduct);
  } catch (err) {
    console.error("Error adding product:", err);
    res.status(500).json({ message: "Server error" });
  }
});

//update product
// routes/productRoutes.js
// Update product
router.put("/:id", upload.single("image"), async (req, res) => {
  try {
    console.log("PUT request received for ID:", req.params.id);
    console.log("Request body:", req.body);
    console.log("File:", req.file);

    const { name, price, description, size } = req.body;
    const image = req.file
      ? `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`
      : undefined;

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      {
        name,
        price,
        description,
        size,
        ...(image && { image }),
      },
      { new: true }
    );

    if (!updatedProduct) {
      console.log("Product not found for ID:", req.params.id);
      return res.status(404).json({ message: "Product not found" });
    }

    console.log("Product updated successfully:", updatedProduct._id);
    res.json(updatedProduct);
  } catch (err) {
    console.error("Error updating product:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Update product
// router.put("/:id", upload.single("image"), async (req, res) => {
//   try {
//     const { name, price, description, size } = req.body;
//     const updateData = { name, price, description, size };

//     if (req.file) {
//       // Update image URL if new image uploaded
//       updateData.image = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
//     }

//     const updatedProduct = await Product.findByIdAndUpdate(
//       req.params.id,
//       updateData,
//       { new: true }
//     );

//     res.json(updatedProduct);
//   } catch (err) {
//     console.error("Error updating product:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// Get all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
