const express = require("express");
const router = express.Router();

const Product = require("../model/product");
const auth = require("../middleware/authMiddleware");


// CREATE PRODUCT
router.post("/", auth, async (req, res) => {
  try {
    const { category, name, brand, price, stock, specs ,img} = req.body;

    if (!category || !name || !price) {
      return res.status(400).json({ error: "Required fields missing" });
    }

    const product = new Product({
      category,
      name,
      brand,
      price,
      stock,
      specs,
      img
    });

    const savedProduct = await product.save();

    res.status(201).json({
      message: "Product created successfully",
      product: savedProduct
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// GET ALL PRODUCTS
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});



// GET PRODUCTS BY CATEGORY
router.get("/category/:category", async (req, res) => {
  try {
    const products = await Product.find({
      category: req.params.category
    });

    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// GET PRODUCT BY ID
router.get("/:id", async (req, res) => {
  console.log("Requested ID:", req.params.id);
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// UPDATE PRODUCT
router.put("/:id", auth, async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json({
      message: "Product updated successfully",
      product: updatedProduct
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// DELETE PRODUCT
router.delete("/:id", auth, async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
