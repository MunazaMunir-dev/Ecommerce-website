
import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// ======================================================
// GET ALL PRODUCTS
// ======================================================

router.get("/", async (req, res) => {
  try {
    const products = await Product.find();

    res.status(200).json(products);
  } catch (error) {
    console.error("PRODUCTS FETCH ERROR:", error);

    res.status(500).json({
      message: "Failed to fetch products",
      error: error.message,
      name: error.name,
      code: error.code || null,
    });
  }
});

// ======================================================
// GET SINGLE PRODUCT
// ======================================================

router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json(product);
  } catch (error) {
    console.error("SINGLE PRODUCT ERROR:", error);

    res.status(500).json({
      message: "Failed to fetch product",
      error: error.message,
      name: error.name,
      code: error.code || null,
    });
  }
});

// ======================================================
// CREATE PRODUCT
// ======================================================

router.post("/", async (req, res) => {
  try {
    const product = await Product.create(req.body);

    res.status(201).json(product);
  } catch (error) {
    console.error("CREATE PRODUCT ERROR:", error);

    res.status(400).json({
      message: "Failed to create product",
      error: error.message,
      name: error.name,
      code: error.code || null,
    });
  }
});

export default router;
