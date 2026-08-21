import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function PaymentSuccess() {
  const [searchParams] = useSearchParams();
  const { token } = useAuth();

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [order, setOrder] = useState(null);

  useEffect(() => {
    const verifyPayment = async () => {
      const sessionId = searchParams.get("session_id");

      if (!sessionId) {
        setError("Payment session not found.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(
          `http://https://ecommerce-website-seven-ashen.vercel.app/api/payments/verify-payment?session_id=${sessionId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Payment verification failed"
          );
        }

        setOrder(data.order);

        localStorage.setItem(
          "order",
          JSON.stringify(data.order)
        );

        // Remove pending order
        localStorage.removeItem("pendingOrder");

      } catch (error) {
        console.error(
          "Payment Verification Error:",
          error
        );

        setError(
          error.message ||
            "Payment verification failed."
        );
      } finally {
        setLoading(false);
      }
    };

    verifyPayment();
  }, [searchParams, token]);

  // ========================================
  // LOADING
  // ========================================

  if (loading) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center px-6">

        <div className="text-center">

          <div className="w-12 h-12 border-4 border-gray-200 border-t-black rounded-full animate-spin mx-auto"></div>

          <h2 className="text-xl font-bold mt-6">
            Verifying Payment...
          </h2>

          <p className="text-gray-500 mt-2">
            Please wait while we confirm your payment.
          </p>

        </div>

      </section>
    );
  }

  // ========================================
  // ERROR
  // ========================================

  if (error) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center px-6">

        <div className="text-center max-w-md">

          <div className="text-6xl mb-6">
            ❌
          </div>

          <h1 className="text-3xl font-bold">
            Payment Verification Failed
          </h1>

          <p className="text-gray-500 mt-3">
            {error}
          </p>

          <Link
            to="/checkout"
            className="inline-block mt-6 bg-black text-white px-8 py-3 rounded-full"
          >
            Back to Checkout
          </Link>

        </div>

      </section>
    );
  }

  // ========================================
  // SUCCESS
  // ========================================

  return (
    <section className="min-h-[70vh] flex items-center justify-center px-6 py-16">

      <div className="text-center max-w-lg">

        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center text-4xl mx-auto">
          ✓
        </div>

        <h1 className="text-4xl font-bold mt-6">
          Payment Successful!
        </h1>

        <p className="text-gray-500 mt-3">
          Your payment has been successfully verified.
        </p>

        {order && (
          <div className="mt-8 border border-gray-200 rounded-2xl p-6 text-left">

            <div className="flex justify-between mb-4">

              <span className="text-gray-500">
                Order ID
              </span>

              <span className="font-semibold">
                #{order._id}
              </span>

            </div>

            <div className="flex justify-between mb-4">

              <span className="text-gray-500">
                Payment
              </span>

              <span className="font-semibold text-green-600">
                Paid
              </span>

            </div>

            <div className="flex justify-between mb-4">

              <span className="text-gray-500">
                Order Status
              </span>

              <span className="font-semibold">
                {order.status}
              </span>

            </div>

            <div className="border-t pt-4 flex justify-between">

              <span className="font-bold">
                Total
              </span>

              <span className="font-bold text-xl">
                PKR{" "}
                {Number(
                  order.total
                ).toLocaleString()}
              </span>

            </div>

          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">

          <Link
            to="/my-orders"
            className="bg-black text-white px-8 py-3 rounded-full"
          >
            View My Orders
          </Link>

          <Link
            to="/shop"
            className="border border-gray-300 px-8 py-3 rounded-full"
          >
            Continue Shopping
          </Link>

        </div>

      </div>

    </section>
  );
}

export default PaymentSuccess;