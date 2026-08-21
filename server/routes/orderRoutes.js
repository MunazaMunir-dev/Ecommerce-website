import express from "express";
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { sendOrderEmail } from "../utils/sendEmail.js";

const router = express.Router();

// ========================================
// CREATE ORDER
// ========================================

router.post("/", async (req, res) => {
  try {
    const {
      userId,
      customer,
      products,
      total,
      paymentMethod,
    } = req.body;

    // ========================================
    // VALIDATION
    // ========================================

    if (!userId) {
      return res.status(400).json({
        message: "User ID is required",
      });
    }

    if (!customer) {
      return res.status(400).json({
        message: "Customer information is required",
      });
    }

    if (!customer.name || !customer.email) {
      return res.status(400).json({
        message:
          "Customer name and email are required",
      });
    }

    if (!products || products.length === 0) {
      return res.status(400).json({
        message: "Products are required",
      });
    }

    if (total === undefined || total === null) {
      return res.status(400).json({
        message: "Order total is required",
      });
    }

    // ========================================
    // CHECK STOCK
    // ========================================

    for (const item of products) {
      if (!item.productId) {
        return res.status(400).json({
          message:
            `Product ID missing for ${item.name}`,
        });
      }

      const quantity = Number(item.quantity);

      if (quantity <= 0) {
        return res.status(400).json({
          message:
            `Invalid quantity for ${item.name}`,
        });
      }

      const product = await Product.findById(
        item.productId
      );

      if (!product) {
        return res.status(404).json({
          message:
            `Product ${item.name} not found`,
        });
      }

      if (Number(product.stock) < quantity) {
        return res.status(400).json({
          message:
            `${product.name} has only ${product.stock} item(s) in stock`,
        });
      }
    }

    // ========================================
    // CREATE ORDER
    // ========================================

    const order = await Order.create({
      userId: userId,

      customer: {
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        address: customer.address,
        city: customer.city,
      },

      products: products.map((item) => ({
        productId: item.productId,
        name: item.name,
        price: Number(item.price),
        quantity: Number(item.quantity),
        image: item.image || "",
      })),

      total: Number(total),

      paymentMethod:
        paymentMethod || "cod",

      paymentStatus: "Pending",

      orderStatus: "Pending",
    });

    // ========================================
    // DECREASE STOCK
    // ========================================

    for (const item of products) {
      await Product.findByIdAndUpdate(
        item.productId,
        {
          $inc: {
            stock: -Number(item.quantity),
          },
        }
      );
    }

    // ========================================
    // SEND EMAIL
    // ========================================

    try {
      await sendOrderEmail({
        customerEmail: customer.email,
        customerName: customer.name,
        orderId: order._id,
        total: order.total,
        products: order.products,
      });

      console.log(
        "Order emails sent successfully ✅"
      );
    } catch (emailError) {
      console.error(
        "Email sending failed ❌:",
        emailError.message
      );

      // Email fail hone par order cancel nahi hoga.
    }

    // ========================================
    // RESPONSE
    // ========================================

    res.status(201).json({
      message:
        "Order created successfully",

      order,
    });

  } catch (error) {
    console.error(
      "Order creation failed ❌:",
      error
    );

    res.status(500).json({
      message:
        "Failed to create order",

      error:
        error.message,
    });
  }
});

// ========================================
// GET MY ORDERS
// ========================================

router.get(
  "/my-orders/:userId",
  async (req, res) => {
    try {
      const orders = await Order.find({
        userId: req.params.userId,
      })
        .populate(
          "products.productId"
        )
        .sort({
          createdAt: -1,
        });

      res.json(orders);

    } catch (error) {
      console.error(
        "My orders failed ❌:",
        error
      );

      res.status(500).json({
        message:
          "Failed to fetch your orders",

        error:
          error.message,
      });
    }
  }
);

// ========================================
// GET ALL ORDERS
// ========================================

router.get(
  "/",
  async (req, res) => {
    try {
      const orders = await Order.find()
        .populate(
          "userId",
          "name email"
        )
        .sort({
          createdAt: -1,
        });

      res.json(orders);

    } catch (error) {
      console.error(
        "Fetch orders failed ❌:",
        error
      );

      res.status(500).json({
        message:
          "Failed to fetch orders",

        error:
          error.message,
      });
    }
  }
);

// ========================================
// UPDATE ORDER STATUS - ADMIN
// ========================================

router.put(
  "/:id/status",
  async (req, res) => {
    try {
      const { status } = req.body;

      // ========================================
      // VALIDATE STATUS
      // ========================================

      const allowedStatuses = [
        "Pending",
        "Processing",
        "Shipped",
        "Delivered",
        "Cancelled",
      ];

      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          message:
            "Invalid order status",
        });
      }

      // ========================================
      // CHECK ORDER EXISTS
      // ========================================

      const existingOrder =
        await Order.findById(
          req.params.id
        );

      if (!existingOrder) {
        return res.status(404).json({
          message:
            "Order not found",
        });
      }

      // ========================================
      // UPDATE STATUS ONLY
      // ========================================

      const updatedOrder =
        await Order.findByIdAndUpdate(
          req.params.id,
          {
            $set: {
              orderStatus: status,
            },
          },
          {
            new: true,
            runValidators: false,
          }
        );

      // ========================================
      // RESPONSE
      // ========================================

      res.status(200).json({
        message:
          "Order status updated successfully",

        order: updatedOrder,
      });

    } catch (error) {
      console.error(
        "Update order status failed ❌:",
        error
      );

      res.status(500).json({
        message:
          "Failed to update order status",

        error:
          error.message,
      });
    }
  }
);

// ========================================
// GET SINGLE ORDER
// ========================================

router.get(
  "/:id",
  async (req, res) => {
    try {
      const order =
        await Order.findById(
          req.params.id
        )
          .populate(
            "userId",
            "name email"
          )
          .populate(
            "products.productId"
          );

      if (!order) {
        return res.status(404).json({
          message:
            "Order not found",
        });
      }

      res.json(order);

    } catch (error) {
      console.error(
        "Fetch order failed ❌:",
        error
      );

      res.status(500).json({
        message:
          "Failed to fetch order",

        error:
          error.message,
      });
    }
  }
);

export default router;