import express from "express";
import Wishlist from "../models/Wishlist.js";
import Product from "../models/Product.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ==========================================
// GET USER WISHLIST
// ==========================================

router.get("/", protect, async (req, res) => {
  try {
    const wishlist = await Wishlist.find({
      userId: req.user._id,
    }).populate("productId");

    res.status(200).json(wishlist);
  } catch (error) {
    console.error("Get wishlist error:", error);

    res.status(500).json({
      message: "Failed to fetch wishlist",
    });
  }
});

// ==========================================
// ADD TO WISHLIST
// ==========================================

router.post("/", protect, async (req, res) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({
        message: "Product ID is required",
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    const existingWishlist = await Wishlist.findOne({
      userId: req.user._id,
      productId,
    });

    if (existingWishlist) {
      return res.status(400).json({
        message: "Product already exists in wishlist",
      });
    }

    const wishlist = await Wishlist.create({
      userId: req.user._id,
      productId,
    });

    const populatedWishlist =
      await wishlist.populate("productId");

    res.status(201).json({
      message: "Product added to wishlist",
      wishlist: populatedWishlist,
    });
  } catch (error) {
    console.error("Add wishlist error:", error);

    res.status(500).json({
      message: "Failed to add product to wishlist",
    });
  }
});

// ==========================================
// REMOVE FROM WISHLIST
// ==========================================

router.delete("/:productId", protect, async (req, res) => {
  try {
    const { productId } = req.params;

    const wishlist = await Wishlist.findOneAndDelete({
      userId: req.user._id,
      productId,
    });

    if (!wishlist) {
      return res.status(404).json({
        message: "Product not found in wishlist",
      });
    }

    res.status(200).json({
      message: "Product removed from wishlist",
    });
  } catch (error) {
    console.error("Remove wishlist error:", error);

    res.status(500).json({
      message: "Failed to remove product from wishlist",
    });
  }
});

export default router;