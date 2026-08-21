import express from "express";
import Review from "../models/Review.js";

const router = express.Router();

// ==========================================
// GET REVIEWS FOR PRODUCT
// ==========================================

router.get("/product/:productId", async (req, res) => {
  try {
    const reviews = await Review.find({
      productId: req.params.productId,
    })
      .populate("userId", "name")
      .sort({ createdAt: -1 });

    res.json(reviews);
  } catch (error) {
    console.error("Fetch reviews error:", error);

    res.status(500).json({
      message: "Failed to fetch reviews",
    });
  }
});

// ==========================================
// ADD REVIEW
// ==========================================

router.post("/", async (req, res) => {
  try {
    const {
      productId,
      userId,
      userName,
      rating,
      comment,
    } = req.body;

    if (!productId || !userId || !userName) {
      return res.status(400).json({
        message: "Product and user information are required",
      });
    }

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({
        message: "Rating must be between 1 and 5",
      });
    }

    if (!comment || !comment.trim()) {
      return res.status(400).json({
        message: "Review comment is required",
      });
    }

    const existingReview = await Review.findOne({
      productId,
      userId,
    });

    if (existingReview) {
      return res.status(400).json({
        message: "You have already reviewed this product",
      });
    }

    const review = await Review.create({
      productId,
      userId,
      userName,
      rating: Number(rating),
      comment: comment.trim(),
    });

    res.status(201).json({
      message: "Review added successfully",
      review,
    });
  } catch (error) {
    console.error("Add review error:", error);

    res.status(500).json({
      message: "Failed to add review",
      error: error.message,
    });
  }
});

// ==========================================
// DELETE REVIEW
// ==========================================

router.delete("/:id", async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(
      req.params.id
    );

    if (!review) {
      return res.status(404).json({
        message: "Review not found",
      });
    }

    res.json({
      message: "Review deleted successfully",
    });
  } catch (error) {
    console.error("Delete review error:", error);

    res.status(500).json({
      message: "Failed to delete review",
    });
  }
});

export default router;