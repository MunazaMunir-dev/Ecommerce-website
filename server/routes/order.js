import express from "express";
import mongoose from "mongoose";

import Order from "../models/Order.js";
import Product from "../models/Product.js";
import { sendOrderEmail } from "../utils/sendEmail.js";

const router = express.Router();


// ========================================
// CREATE ORDER
// POST /api/orders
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


    // Validate MongoDB User ID
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        message: "Invalid User ID",
      });
    }


    if (!customer) {
      return res.status(400).json({
        message: "Customer information is required",
      });
    }


    if (
      !customer.name ||
      !customer.email ||
      !customer.phone ||
      !customer.address ||
      !customer.city
    ) {
      return res.status(400).json({
        message:
          "Complete customer information is required",
      });
    }


    if (
      !products ||
      !Array.isArray(products) ||
      products.length === 0
    ) {
      return res.status(400).json({
        message: "Products are required",
      });
    }


    if (
      total === undefined ||
      total === null ||
      Number(total) < 0
    ) {
      return res.status(400).json({
        message: "Valid order total is required",
      });
    }


    // ========================================
    // CHECK PRODUCTS + STOCK
    // ========================================

    for (const item of products) {

      if (!item.productId) {
        return res.status(400).json({
          message:
            `Product ID missing for ${item.name || "product"}`,
        });
      }


      if (
        !mongoose.Types.ObjectId.isValid(
          item.productId
        )
      ) {
        return res.status(400).json({
          message:
            `Invalid product ID for ${item.name || "product"}`,
        });
      }


      const quantity =
        Number(item.quantity);


      if (!quantity || quantity <= 0) {
        return res.status(400).json({
          message:
            `Invalid quantity for ${item.name || "product"}`,
        });
      }


      const product =
        await Product.findById(
          item.productId
        );


      if (!product) {
        return res.status(404).json({
          message:
            `Product ${item.name || item.productId} not found`,
        });
      }


      // ========================================
      // STOCK CHECK
      // ========================================

      if (
        Number(product.stock || 0) <
        quantity
      ) {
        return res.status(400).json({
          message:
            `${product.name} has only ${product.stock} item(s) in stock`,
        });
      }
    }


    // ========================================
    // CREATE ORDER
    // ========================================

    const order =
      await Order.create({

        userId,

        customer: {
          name: customer.name,
          email: customer.email,
          phone: customer.phone,
          address: customer.address,
          city: customer.city,
        },

        products: products.map(
          (item) => ({
            productId:
              item.productId,

            name:
              item.name,

            price:
              Number(item.price),

            quantity:
              Number(item.quantity),

            image:
              item.image || "",
          })
        ),

        total:
          Number(total),

        paymentMethod:
          paymentMethod === "card"
            ? "card"
            : "cod",

        paymentStatus:
          "Pending",

        orderStatus:
          "Pending",
      });


    // ========================================
    // DECREASE STOCK
    // ========================================

    for (const item of products) {

      await Product.findByIdAndUpdate(
        item.productId,
        {
          $inc: {
            stock:
              -Number(item.quantity),
          },
        }
      );
    }


    // ========================================
    // SEND ORDER EMAILS
    // ========================================

    try {

      await sendOrderEmail({
        customerEmail:
          customer.email,

        customerName:
          customer.name,

        orderId:
          order._id,

        total:
          order.total,

        products:
          order.products,
      });


      console.log(
        "Order emails sent successfully ✅"
      );

    } catch (emailError) {

      console.error(
        "Email sending failed ❌:",
        emailError.message
      );

      // Email fail hone par order
      // cancel nahi hoga.
    }


    // ========================================
    // RESPONSE
    // ========================================

    return res.status(201).json({

      message:
        "Order created successfully",

      order,

    });


  } catch (error) {

    console.error(
      "Order creation failed ❌:",
      error
    );


    return res.status(500).json({

      message:
        "Failed to create order",

      error:
        error.message,

    });
  }
});


// ========================================
// GET MY ORDERS
// GET /api/orders/my-orders/:userId
// ========================================

router.get(
  "/my-orders/:userId",
  async (req, res) => {

    try {

      const { userId } =
        req.params;


      if (
        !mongoose.Types.ObjectId.isValid(
          userId
        )
      ) {
        return res.status(400).json({
          message: "Invalid User ID",
        });
      }


      const orders =
        await Order.find({
          userId,
        })
          .populate(
            "products.productId"
          )
          .sort({
            createdAt: -1,
          });


      return res.json(orders);


    } catch (error) {

      console.error(
        "My orders failed ❌:",
        error
      );


      return res.status(500).json({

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
// GET /api/orders
// ========================================

router.get(
  "/",
  async (req, res) => {

    try {

      const orders =
        await Order.find()

          .populate(
            "userId",
            "name email"
          )

          .populate(
            "products.productId"
          )

          .sort({
            createdAt: -1,
          });


      return res.json(orders);


    } catch (error) {

      console.error(
        "Fetch orders failed ❌:",
        error
      );


      return res.status(500).json({

        message:
          "Failed to fetch orders",

        error:
          error.message,

      });
    }
  }
);


// ========================================
// GET SINGLE ORDER
// GET /api/orders/:id
// ========================================

router.get(
  "/:id",
  async (req, res) => {

    try {

      const { id } =
        req.params;


      if (
        !mongoose.Types.ObjectId.isValid(id)
      ) {
        return res.status(400).json({
          message: "Invalid order ID",
        });
      }


      const order =
        await Order.findById(id)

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


      return res.json(order);


    } catch (error) {

      console.error(
        "Fetch order failed ❌:",
        error
      );


      return res.status(500).json({

        message:
          "Failed to fetch order",

        error:
          error.message,

      });
    }
  }
);


// ========================================
// EXPORT
// ========================================

export default router;