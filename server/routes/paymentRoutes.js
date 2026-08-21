
import express from "express";
import Stripe from "stripe";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();

const stripe = new Stripe(
  process.env.STRIPE_SECRET_KEY
);


// ========================================
// CREATE STRIPE CHECKOUT SESSION
// ========================================

router.post("/create-checkout-session", async (req, res) => {
  try {
   const {
  products,
  userId,
  customer,
  orderId,
} = req.body;

    // Check products
    if (!products || products.length === 0) {
      return res.status(400).json({
        message: "Products are required",
      });
    }


    // Create Stripe line items
    const lineItems = products.map((product) => ({
      price_data: {
        currency: "pkr",

        product_data: {
          name: product.name,

          images: product.image
            ? [product.image]
            : [],
        },

        unit_amount:
          Math.round(
            Number(product.price) * 100
          ),
      },

      quantity: Number(product.quantity),
    }));


    // Create Stripe session
    const session =
      await stripe.checkout.sessions.create({

        payment_method_types: [
          "card",
        ],

        line_items: lineItems,

        mode: "payment",

        customer_email:
          customer?.email || undefined,
metadata: {
  userId: userId || "",
  orderId: orderId || "",
},
        success_url:
          "http://localhost:5173/payment-success?session_id={CHECKOUT_SESSION_ID}",

        cancel_url:
          "http://localhost:5173/checkout",
      });


    res.status(200).json({
      success: true,

      sessionId: session.id,

      url: session.url,
    });

  } catch (error) {

    console.error(
      "Stripe Checkout Error:",
      error
    );

    res.status(500).json({
      success: false,

      message:
        error.message ||
        "Failed to create payment session",
    });
  }
});

router.get("/verify-payment", async (req, res) => {
  try {
    const { session_id } = req.query;

    if (!session_id) {
      return res.status(400).json({
        message: "Session ID is required",
      });
    }

    const session = await stripe.checkout.sessions.retrieve(
      session_id
    );

    if (session.payment_status !== "paid") {
      return res.status(400).json({
        message: "Payment has not been completed",
      });
    }

    const orderId = session.metadata.orderId;

    if (!orderId) {
      return res.status(400).json({
        message: "Order ID not found",
      });
    }

    const Order = (await import("../models/Order.js")).default;

    const order = await Order.findByIdAndUpdate(
      orderId,
      {
        paymentStatus: "Paid",
        status: "Processing",
      },
      {
        new: true,
      }
    );

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.json({
      success: true,
      message: "Payment verified successfully",
      order,
    });

  } catch (error) {
    console.error(
      "Payment verification error:",
      error
    );

    res.status(500).json({
      message:
        error.message ||
        "Payment verification failed",
    });
  }
});
export default router;
