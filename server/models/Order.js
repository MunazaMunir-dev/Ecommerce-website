import mongoose from "mongoose";

const orderProductSchema = new mongoose.Schema(
  {
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    price: {
      type: Number,
      required: true,
    },

    quantity: {
      type: Number,
      required: true,
      min: 1,
    },

    image: {
      type: String,
      default: "",
    },
  },
  {
    _id: false,
  }
);

const orderSchema = new mongoose.Schema(
  {
    // ========================================
    // USER
    // ========================================

    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    // ========================================
    // CUSTOMER INFORMATION
    // ========================================

    customer: {
      name: {
        type: String,
        required: true,
      },

      email: {
        type: String,
        required: true,
      },

      phone: {
        type: String,
        required: true,
      },

      address: {
        type: String,
        required: true,
      },

      city: {
        type: String,
        required: true,
      },
    },

    // ========================================
    // PRODUCTS
    // ========================================

    products: {
      type: [orderProductSchema],
      required: true,
    },

    // ========================================
    // TOTAL
    // ========================================

    total: {
      type: Number,
      required: true,
      min: 0,
    },

    // ========================================
    // PAYMENT METHOD
    // ========================================

    paymentMethod: {
      type: String,
      enum: ["cod", "card"],
      default: "cod",
    },

    // ========================================
    // PAYMENT STATUS
    // ========================================

    paymentStatus: {
      type: String,
      enum: [
        "Pending",
        "Paid",
        "Failed",
        "Refunded",
      ],
      default: "Pending",
    },

    // ========================================
    // ORDER STATUS
    // ========================================

    orderStatus: {
      type: String,
      enum: [
        "Pending",
        "Processing",
        "Shipped",
        "Delivered",
        "Cancelled",
      ],
      default: "Pending",
    },
  },

  // ========================================
  // TIMESTAMPS
  // ========================================

  {
    timestamps: true,
  }
);

// ========================================
// MODEL
// ========================================

const Order = mongoose.model(
  "Order",
  orderSchema
);

export default Order;