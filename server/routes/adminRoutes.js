import express from "express";
import mongoose from "mongoose";

import User from "../models/User.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";

import {
  protect,
  adminOnly,
} from "../middleware/authMiddleware.js";

const router = express.Router();


// ======================================================
// ADMIN DASHBOARD
// GET /api/admin/dashboard
// ======================================================

router.get(
  "/dashboard",
  protect,
  adminOnly,
  async (req, res) => {
    try {
      const totalUsers =
        await User.countDocuments();

      const totalProducts =
        await Product.countDocuments();

      const products =
        await Product.find().select("stock");

      const totalStock =
        products.reduce(
          (total, product) =>
            total + Number(product.stock || 0),
          0
        );

      const lowStockProducts =
        products.filter((product) => {
          const stock =
            Number(product.stock || 0);

          return stock > 0 && stock <= 5;
        }).length;

      const outOfStockProducts =
        products.filter(
          (product) =>
            Number(product.stock || 0) === 0
        ).length;

      const orders =
        await Order.find();

      const totalOrders =
        orders.length;

      const totalRevenue =
        orders.reduce((total, order) => {
          if (
            order.orderStatus === "Cancelled"
          ) {
            return total;
          }

          return (
            total +
            Number(order.total || 0)
          );
        }, 0);

      const totalSales =
        orders.reduce((total, order) => {
          if (
            order.orderStatus === "Cancelled"
          ) {
            return total;
          }

          const orderSales =
            (order.products || []).reduce(
              (sum, product) =>
                sum +
                Number(product.quantity || 0),
              0
            );

          return total + orderSales;
        }, 0);

      const monthlySales =
        Array.from(
          { length: 12 },
          (_, index) => ({
            month:
              new Date(
                2000,
                index,
                1
              ).toLocaleString(
                "default",
                {
                  month: "short",
                }
              ),
            sales: 0,
            revenue: 0,
          })
        );

      orders.forEach((order) => {
        if (
          order.orderStatus === "Cancelled"
        ) {
          return;
        }

        if (!order.createdAt) {
          return;
        }

        const orderDate =
          new Date(order.createdAt);

        const month =
          orderDate.getMonth();

        const sales =
          (order.products || []).reduce(
            (total, product) =>
              total +
              Number(product.quantity || 0),
            0
          );

        const revenue =
          Number(order.total || 0);

        monthlySales[month].sales += sales;
        monthlySales[month].revenue += revenue;
      });

      return res.json({
        message:
          "Admin dashboard data",

        stats: {
          totalUsers,
          totalProducts,
          totalOrders,
          totalRevenue,
          totalStock,
          totalSales,
          lowStockProducts,
          outOfStockProducts,
        },

        monthlySales,
      });

    } catch (error) {
      console.error(
        "Dashboard error:",
        error
      );

      return res.status(500).json({
        message:
          "Failed to load dashboard",

        error:
          error.message,
      });
    }
  }
);


// ======================================================
// GET ALL USERS
// GET /api/admin/users
// ======================================================

router.get(
  "/users",
  protect,
  adminOnly,
  async (req, res) => {
    try {
      const users =
        await User.find()
          .select("-password")
          .sort({
            createdAt: -1,
          });

      return res.json(users);

    } catch (error) {
      console.error(
        "Users error:",
        error
      );

      return res.status(500).json({
        message:
          "Failed to fetch users",

        error:
          error.message,
      });
    }
  }
);


// ======================================================
// GET ALL ORDERS
// GET /api/admin/orders
// ======================================================

router.get(
  "/orders",
  protect,
  adminOnly,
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
        "Orders error:",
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


// ======================================================
// UPDATE ORDER STATUS
// PUT /api/admin/orders/:id/status
// ======================================================

router.put(
  "/orders/:id/status",
  protect,
  adminOnly,
  async (req, res) => {
    try {
      const { status } = req.body;

      // ======================================
      // ALLOWED STATUSES
      // ======================================

      const allowedStatuses = [
        "Pending",
        "Processing",
        "Shipped",
        "Delivered",
        "Cancelled",
      ];

      if (
        !allowedStatuses.includes(status)
      ) {
        return res.status(400).json({
          message:
            "Invalid order status",
        });
      }

      // ======================================
      // VALIDATE ORDER ID
      // ======================================

      if (
        !mongoose.Types.ObjectId.isValid(
          req.params.id
        )
      ) {
        return res.status(400).json({
          message:
            "Invalid order ID",
        });
      }

      // ======================================
      // FIND EXISTING ORDER
      // ======================================

      const order =
        await Order.findById(
          req.params.id
        );

      if (!order) {
        return res.status(404).json({
          message:
            "Order not found",
        });
      }

      // ======================================
      // ALREADY CANCELLED
      // ======================================

      if (
        order.orderStatus === "Cancelled" &&
        status === "Cancelled"
      ) {
        return res.status(400).json({
          message:
            "Order is already cancelled",
        });
      }

      // ======================================
      // CANCEL ORDER
      // RESTORE STOCK
      // ======================================

      if (
        status === "Cancelled" &&
        order.orderStatus !== "Cancelled"
      ) {
        for (
          const item of order.products || []
        ) {
          const productId =
            item.productId;

          const quantity =
            Number(
              item.quantity || 0
            );

          if (
            !productId ||
            quantity <= 0
          ) {
            continue;
          }

          const product =
            await Product.findById(
              productId
            );

          if (!product) {
            continue;
          }

          product.stock =
            Number(
              product.stock || 0
            ) + quantity;

          await product.save();
        }
      }

      // ======================================
      // UPDATE ONLY STATUS
      // ======================================
      //
      // IMPORTANT:
      // Do NOT use order.save()
      //
      // This avoids:
      // Order validation failed:
      // userId: Path `userId` is required
      //
      // Especially for old orders that may
      // have missing userId.
      // ======================================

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

      if (!updatedOrder) {
        return res.status(404).json({
          message:
            "Order not found",
        });
      }

      // ======================================
      // RESPONSE
      // ======================================

      return res.json({
        message:
          status === "Cancelled"
            ? "Order cancelled and stock restored successfully"
            : "Order status updated successfully",

        order: updatedOrder,
      });

    } catch (error) {
      console.error(
        "UPDATE ORDER STATUS ERROR:",
        error
      );

      return res.status(500).json({
        message:
          "Failed to update order status",

        error:
          error.message,
      });
    }
  }
);


// ======================================================
// GET ALL PRODUCTS
// GET /api/admin/products
// ======================================================

router.get(
  "/products",
  protect,
  adminOnly,
  async (req, res) => {
    try {
      const products =
        await Product.find()
          .sort({
            createdAt: -1,
          });

      return res.json(products);

    } catch (error) {
      console.error(
        "Products error:",
        error
      );

      return res.status(500).json({
        message:
          "Failed to fetch products",

        error:
          error.message,
      });
    }
  }
);


// ======================================================
// ADD PRODUCT
// POST /api/admin/products
// ======================================================

router.post(
  "/products",
  protect,
  adminOnly,
  async (req, res) => {
    try {
      const {
        name,
        description,
        price,
        category,
        image,
        stock,
        rating,
        featured,
      } = req.body;

      // ======================================
      // VALIDATION
      // ======================================

      if (
        !name ||
        !description ||
        price === undefined ||
        !category ||
        !image
      ) {
        return res.status(400).json({
          message:
            "Name, description, price, category and image are required",
        });
      }

      // ======================================
      // CREATE PRODUCT
      // ======================================

      const product =
        await Product.create({
          name,
          description,
          price,
          category,
          image,

          stock:
            stock !== undefined
              ? stock
              : 0,

          rating:
            rating !== undefined
              ? rating
              : 0,

          featured:
            featured !== undefined
              ? featured
              : false,
        });

      return res.status(201).json({
        message:
          "Product created successfully",

        product,
      });

    } catch (error) {
      console.error(
        "Create product error:",
        error
      );

      return res.status(500).json({
        message:
          "Failed to create product",

        error:
          error.message,
      });
    }
  }
);


// ======================================================
// UPDATE PRODUCT
// PUT /api/admin/products/:id
// ======================================================

router.put(
  "/products/:id",
  protect,
  adminOnly,
  async (req, res) => {
    try {
      const {
        name,
        description,
        price,
        category,
        image,
        stock,
        rating,
        featured,
      } = req.body;

      // ======================================
      // VALIDATE PRODUCT ID
      // ======================================

      if (
        !mongoose.Types.ObjectId.isValid(
          req.params.id
        )
      ) {
        return res.status(400).json({
          message:
            "Invalid product ID",
        });
      }

      // ======================================
      // FIND PRODUCT
      // ======================================

      const product =
        await Product.findById(
          req.params.id
        );

      if (!product) {
        return res.status(404).json({
          message:
            "Product not found",
        });
      }

      // ======================================
      // UPDATE FIELDS
      // ======================================

      if (name !== undefined) {
        product.name = name;
      }

      if (description !== undefined) {
        product.description =
          description;
      }

      if (price !== undefined) {
        product.price = price;
      }

      if (category !== undefined) {
        product.category = category;
      }

      if (image !== undefined) {
        product.image = image;
      }

      if (stock !== undefined) {
        product.stock = stock;
      }

      if (rating !== undefined) {
        product.rating = rating;
      }

      if (featured !== undefined) {
        product.featured = featured;
      }

      // ======================================
      // SAVE PRODUCT
      // ======================================

      await product.save();

      return res.json({
        message:
          "Product updated successfully",

        product,
      });

    } catch (error) {
      console.error(
        "Update product error:",
        error
      );

      return res.status(500).json({
        message:
          "Failed to update product",

        error:
          error.message,
      });
    }
  }
);


// ======================================================
// DELETE PRODUCT
// DELETE /api/admin/products/:id
// ======================================================

router.delete(
  "/products/:id",
  protect,
  adminOnly,
  async (req, res) => {
    try {
      // ======================================
      // VALIDATE PRODUCT ID
      // ======================================

      if (
        !mongoose.Types.ObjectId.isValid(
          req.params.id
        )
      ) {
        return res.status(400).json({
          message:
            "Invalid product ID",
        });
      }

      // ======================================
      // DELETE PRODUCT
      // ======================================

      const product =
        await Product.findByIdAndDelete(
          req.params.id
        );

      if (!product) {
        return res.status(404).json({
          message:
            "Product not found",
        });
      }

      return res.json({
        message:
          "Product deleted successfully",
      });

    } catch (error) {
      console.error(
        "Delete product error:",
        error
      );

      return res.status(500).json({
        message:
          "Failed to delete product",

        error:
          error.message,
      });
    }
  }
);


// ======================================================
// EXPORT
// ======================================================

export default router;