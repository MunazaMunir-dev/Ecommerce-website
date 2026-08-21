import express from "express";
import Coupon from "../models/Coupon.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// ==========================================
// CREATE COUPON — ADMIN
// ==========================================

router.post("/", protect, async (req, res) => {
  try {
    // Sirf admin coupon create kar sakta hai
    if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "Admin access required",
      });
    }

    const {
      code,
      discountType,
      discountValue,
      minimumOrderAmount,
      maximumDiscount,
      expiryDate,
      usageLimit,
    } = req.body;

    // Validate required fields
    if (
      !code ||
      !discountType ||
      discountValue === undefined ||
      !expiryDate
    ) {
      return res.status(400).json({
        message: "Required fields are missing",
      });
    }

    // Validate discount type
    if (!["percentage", "fixed"].includes(discountType)) {
      return res.status(400).json({
        message: "Invalid discount type",
      });
    }

    // Percentage validation
    if (
      discountType === "percentage" &&
      (discountValue <= 0 || discountValue > 100)
    ) {
      return res.status(400).json({
        message: "Percentage discount must be between 1 and 100",
      });
    }

    // Fixed discount validation
    if (
      discountType === "fixed" &&
      discountValue <= 0
    ) {
      return res.status(400).json({
        message: "Discount value must be greater than 0",
      });
    }

    // Check duplicate coupon
    const existingCoupon = await Coupon.findOne({
      code: code.toUpperCase().trim(),
    });

    if (existingCoupon) {
      return res.status(400).json({
        message: "Coupon already exists",
      });
    }

    // Check expiry
    if (new Date(expiryDate) <= new Date()) {
      return res.status(400).json({
        message: "Expiry date must be in the future",
      });
    }

    // Create coupon
    const coupon = await Coupon.create({
      code: code.toUpperCase().trim(),
      discountType,
      discountValue,
      minimumOrderAmount: minimumOrderAmount || 0,
      maximumDiscount:
        maximumDiscount || null,
      expiryDate,
      usageLimit: usageLimit || null,
    });

    res.status(201).json({
      message: "Coupon created successfully",
      coupon,
    });
  } catch (error) {
    console.error("Create coupon error:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
});

// ==========================================
// GET ALL COUPONS — ADMIN
// ==========================================

router.get("/", protect, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "Admin access required",
      });
    }

    const coupons = await Coupon.find().sort({
      createdAt: -1,
    });

    res.json(coupons);
  } catch (error) {
    console.error("Get coupons error:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
});

// ==========================================
// DELETE COUPON — ADMIN
// ==========================================

router.delete("/:id", protect, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({
        message: "Admin access required",
      });
    }

    const coupon = await Coupon.findById(
      req.params.id
    );

    if (!coupon) {
      return res.status(404).json({
        message: "Coupon not found",
      });
    }

    await Coupon.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Coupon deleted successfully",
    });
  } catch (error) {
    console.error("Delete coupon error:", error);

    res.status(500).json({
      message: "Server error",
    });
  }
});

// ==========================================
// APPLY / VALIDATE COUPON
// ==========================================

router.post("/validate", protect, async (req, res) => {
  try {
    const { code, orderAmount } = req.body;

    if (!code) {
      return res.status(400).json({
        message: "Coupon code is required",
      });
    }

    const coupon = await Coupon.findOne({
      code: code.toUpperCase().trim(),
    });

    if (!coupon) {
      return res.status(404).json({
        message: "Invalid coupon code",
      });
    }

    // Active check
    if (!coupon.isActive) {
      return res.status(400).json({
        message: "Coupon is inactive",
      });
    }

    // Expiry check
    if (new Date() > coupon.expiryDate) {
      return res.status(400).json({
        message: "Coupon has expired",
      });
    }

    // Usage limit
    if (
      coupon.usageLimit !== null &&
      coupon.usedCount >= coupon.usageLimit
    ) {
      return res.status(400).json({
        message: "Coupon usage limit reached",
      });
    }

    // Minimum order
    if (
      orderAmount < coupon.minimumOrderAmount
    ) {
      return res.status(400).json({
        message: `Minimum order amount is PKR ${coupon.minimumOrderAmount}`,
      });
    }

    // Calculate discount
    let discount = 0;

    if (coupon.discountType === "percentage") {
      discount =
        (orderAmount * coupon.discountValue) /
        100;

      // Maximum discount
      if (
        coupon.maximumDiscount !== null &&
        discount > coupon.maximumDiscount
      ) {
        discount = coupon.maximumDiscount;
      }
    } else {
      discount = coupon.discountValue;
    }

    // Discount should never exceed order amount
    discount = Math.min(
      discount,
      orderAmount
    );

    const finalAmount =
      orderAmount - discount;

    res.json({
      message: "Coupon applied successfully",
      coupon: {
        id: coupon._id,
        code: coupon.code,
        discountType: coupon.discountType,
        discountValue: coupon.discountValue,
      },
      discount,
      finalAmount,
    });
  } catch (error) {
    console.error(
      "Validate coupon error:",
      error
    );

    res.status(500).json({
      message: "Server error",
    });
  }
});

export default router;