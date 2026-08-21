import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const { user, token } = useAuth();
  const navigate = useNavigate();

  // ==========================================
  // GET USER ID SAFELY
  // ==========================================

  const getUserId = () => {
    if (user?._id) {
      return user._id;
    }

    if (user?.id) {
      return user.id;
    }

    try {
      const savedUser = localStorage.getItem("user");

      if (savedUser) {
        const parsedUser = JSON.parse(savedUser);

        return (
          parsedUser?._id ||
          parsedUser?.id ||
          null
        );
      }
    } catch (error) {
      console.error("Failed to read saved user:", error);
    }

    return null;
  };

  // ==========================================
  // FORM
  // ==========================================

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: "",
    address: "",
    city: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [loading, setLoading] = useState(false);

  // ==========================================
  // COUPON STATES
  // ==========================================

  const [couponCode, setCouponCode] = useState("");
  const [coupon, setCoupon] = useState(null);
  const [discount, setDiscount] = useState(0);
  const [couponLoading, setCouponLoading] = useState(false);

  // ==========================================
  // FINAL TOTAL
  // ==========================================

  const finalTotal = Math.max(
    Number(cartTotal) - Number(discount),
    0
  );

  // ==========================================
  // FORM CHANGE
  // ==========================================

  const handleChange = (e) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  // ==========================================
  // APPLY COUPON
  // ==========================================

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) {
      alert("Please enter a coupon code.");
      return;
    }

    if (!token) {
      alert("Please login before applying a coupon.");
      navigate("/login");
      return;
    }

    setCouponLoading(true);

    try {
      const response = await fetch(
        "http://https://ecommerce-website-seven-ashen.vercel.app/api/coupons/validate",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            code: couponCode.trim().toUpperCase(),
            orderAmount: Number(cartTotal),
          }),
        }
      );

      const data = await response.json();

      console.log("Coupon response:", data);

      if (!response.ok) {
        setCoupon(null);
        setDiscount(0);

        alert(data.message || "Invalid coupon.");

        return;
      }

      setCoupon(data.coupon);
      setDiscount(Number(data.discount || 0));

      alert("Coupon applied successfully!");
    } catch (error) {
      console.error("Apply coupon error:", error);

      alert("Server error while applying coupon.");
    } finally {
      setCouponLoading(false);
    }
  };

  // ==========================================
  // REMOVE COUPON
  // ==========================================

  const handleRemoveCoupon = () => {
    setCouponCode("");
    setCoupon(null);
    setDiscount(0);
  };

  // ==========================================
  // PLACE ORDER
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    // ========================================
    // CHECK CART
    // ========================================

    if (!cart || cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    // ========================================
    // CHECK LOGIN
    // ========================================

    if (!token) {
      alert("Please login before placing an order.");
      navigate("/login");
      return;
    }

    // ========================================
    // CHECK USER ID
    // ========================================

    const currentUserId = getUserId();

    console.log("User from AuthContext:", user);
    console.log("User ID:", currentUserId);

    if (!currentUserId) {
      alert(
        "User information is missing. Please logout and login again."
      );

      return;
    }

    setLoading(true);

    try {
      // ========================================
      // PRODUCTS
      // ========================================

      const orderProducts = cart.map((item) => ({
        productId: item._id || item.id,
        name: item.name,
        price: Number(item.price),
        quantity: Number(item.quantity),
        image: item.image || "",
      }));

      // ========================================
      // CHECK PRODUCT IDS
      // ========================================

      const invalidProduct = orderProducts.find(
        (item) => !item.productId
      );

      if (invalidProduct) {
        throw new Error(
          `Product ID missing for ${invalidProduct.name}`
        );
      }

      // ========================================
      // ORDER DATA
      // ========================================

      const orderData = {
        userId: currentUserId,

        customer: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
        },

        products: orderProducts,

        subtotal: Number(cartTotal),

        discount: Number(discount),

        couponCode: coupon?.code || null,

        total: Number(finalTotal),

        paymentMethod: paymentMethod,

        paymentStatus: "Pending",
      };

      console.log("Sending order:", orderData);

      // ========================================
      // CREATE ORDER
      // ========================================

      const response = await fetch(
        "http://https://ecommerce-website-seven-ashen.vercel.app/api/orders",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify(orderData),
        }
      );

      let data = {};

      try {
        data = await response.json();
      } catch {
        data = {};
      }

      console.log("Order response:", data);

      if (!response.ok) {
        throw new Error(
          data?.message ||
            data?.error ||
            "Failed to create order"
        );
      }

      // ========================================
      // CHECK ORDER
      // ========================================

      if (!data?.order?._id) {
        throw new Error(
          "Order was created but order information was not returned."
        );
      }

      // ========================================
      // SAVE ORDER
      // ========================================

      localStorage.setItem(
        "order",
        JSON.stringify(data.order)
      );

      // ========================================
      // CARD PAYMENT
      // ========================================

      if (paymentMethod === "card") {
        const paymentResponse = await fetch(
          "http://https://ecommerce-website-seven-ashen.vercel.app/api/payments/create-checkout-session",
          {
            method: "POST",

            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },

            body: JSON.stringify({
              products: cart.map((item) => ({
                name: item.name,
                price: Number(item.price),
                quantity: Number(item.quantity),
                image: item.image || "",
              })),

              userId: currentUserId,

              customer: formData,

              orderId: data.order._id,

              subtotal: Number(cartTotal),

              discount: Number(discount),

              couponCode: coupon?.code || null,

              total: Number(finalTotal),
            }),
          }
        );

        let paymentData = {};

        try {
          paymentData =
            await paymentResponse.json();
        } catch {
          paymentData = {};
        }

        console.log(
          "Payment response:",
          paymentData
        );

        if (!paymentResponse.ok) {
          throw new Error(
            paymentData?.message ||
              paymentData?.error ||
              "Payment session failed"
          );
        }

        if (!paymentData?.url) {
          throw new Error(
            "Payment URL was not returned."
          );
        }

        // Clear cart after payment
        // session successfully created

        clearCart();

        window.location.href =
          paymentData.url;

        return;
      }

      // ========================================
      // COD SUCCESS
      // ========================================

      clearCart();

      navigate("/order-success");
    } catch (error) {
      console.error(
        "Checkout Error:",
        error
      );

      alert(
        error.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // EMPTY CART
  // ==========================================

  if (!cart || cart.length === 0) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center px-6">
        <div className="text-center">

          <div className="text-6xl mb-6">
            🛒
          </div>

          <h1 className="text-3xl font-bold">
            Your Cart is Empty
          </h1>

          <p className="text-gray-500 mt-3">
            Add some products before checkout.
          </p>

          <Link
            to="/shop"
            className="inline-block mt-6 bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800 transition"
          >
            Go to Shop
          </Link>

        </div>
      </section>
    );
  }

  // ==========================================
  // CHECKOUT PAGE
  // ==========================================

  return (
    <section className="py-16">

      <div className="max-w-6xl mx-auto px-6">

        {/* PAGE HEADING */}

        <div className="mb-10">

          <h1 className="text-4xl font-bold">
            Checkout
          </h1>

          <p className="text-gray-500 mt-2">
            Complete your order and choose your
            payment method.
          </p>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">

          {/* =====================================
              LEFT SIDE
          ====================================== */}

          <form
            onSubmit={handleSubmit}
            className="space-y-8"
          >

            {/* DELIVERY */}

            <div>

              <h2 className="text-xl font-bold mb-5">
                Delivery Information
              </h2>

              {/* NAME */}

              <div className="mb-5">

                <label className="block text-sm font-medium mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-black"
                />

              </div>

              {/* EMAIL */}

              <div className="mb-5">

                <label className="block text-sm font-medium mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-black"
                />

              </div>

              {/* PHONE */}

              <div className="mb-5">

                <label className="block text-sm font-medium mb-2">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="03XX XXXXXXX"
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-black"
                />

              </div>

              {/* ADDRESS */}

              <div className="mb-5">

                <label className="block text-sm font-medium mb-2">
                  Delivery Address
                </label>

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your complete delivery address"
                  required
                  rows="4"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-black resize-none"
                />

              </div>

              {/* CITY */}

              <div>

                <label className="block text-sm font-medium mb-2">
                  City
                </label>

                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter your city"
                  required
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-black"
                />

              </div>

            </div>

            {/* =====================================
                PAYMENT METHOD
            ====================================== */}

            <div>

              <h2 className="text-xl font-bold mb-5">
                Payment Method
              </h2>

              <div className="space-y-4">

                {/* COD */}

                <label
                  className={`flex items-center gap-4 p-5 rounded-xl border cursor-pointer transition ${
                    paymentMethod === "cod"
                      ? "border-black bg-gray-50"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                >

                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    checked={
                      paymentMethod === "cod"
                    }
                    onChange={(e) =>
                      setPaymentMethod(
                        e.target.value
                      )
                    }
                    className="w-5 h-5"
                  />

                  <div>

                    <p className="font-semibold">
                      Cash on Delivery
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      Pay when your order arrives.
                    </p>

                  </div>

                </label>

                {/* CARD */}

                <label
                  className={`flex items-center gap-4 p-5 rounded-xl border cursor-pointer transition ${
                    paymentMethod === "card"
                      ? "border-black bg-gray-50"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                >

                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={
                      paymentMethod === "card"
                    }
                    onChange={(e) =>
                      setPaymentMethod(
                        e.target.value
                      )
                    }
                    className="w-5 h-5"
                  />

                  <div>

                    <p className="font-semibold">
                      Credit / Debit Card
                    </p>

                    <p className="text-sm text-gray-500 mt-1">
                      Pay securely online.
                    </p>

                  </div>

                </label>

              </div>

            </div>

            {/* PLACE ORDER */}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-black text-white py-4 rounded-xl font-semibold hover:bg-gray-800 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading
                ? "Processing..."
                : paymentMethod === "card"
                ? "Continue to Payment"
                : "Place Order"}
            </button>

          </form>

          {/* =====================================
              RIGHT SIDE
          ====================================== */}

          <div className="border border-gray-200 rounded-2xl p-6 h-fit">

            <h2 className="text-xl font-bold">
              Order Summary
            </h2>

            {/* PRODUCTS */}

            <div className="mt-6 space-y-5">

              {cart.map((item) => (

                <div
                  key={item._id || item.id}
                  className="flex items-center gap-4"
                >

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg bg-gray-100"
                  />

                  <div className="flex-1">

                    <p className="font-medium">
                      {item.name}
                    </p>

                    <p className="text-sm text-gray-500">
                      Qty: {item.quantity}
                    </p>

                    <p className="text-sm text-gray-500">
                      PKR{" "}
                      {Number(
                        item.price
                      ).toLocaleString()}
                    </p>

                  </div>

                  <p className="font-semibold">
                    PKR{" "}
                    {(
                      Number(item.price) *
                      Number(item.quantity)
                    ).toLocaleString()}
                  </p>

                </div>

              ))}

            </div>

            {/* =====================================
                COUPON
            ====================================== */}

            <div className="border-t mt-6 pt-6">

              <h3 className="font-semibold mb-3">
                Have a Coupon?
              </h3>

              {!coupon ? (

                <div className="flex gap-2">

                  <input
                    type="text"
                    value={couponCode}
                    onChange={(e) =>
                      setCouponCode(
                        e.target.value.toUpperCase()
                      )
                    }
                    placeholder="Enter coupon code"
                    className="flex-1 border border-gray-200 rounded-xl px-4 py-3 outline-none focus:border-black"
                  />

                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    disabled={couponLoading}
                    className="bg-black text-white px-5 rounded-xl font-semibold hover:bg-gray-800 transition disabled:opacity-50"
                  >
                    {couponLoading
                      ? "Applying..."
                      : "Apply"}
                  </button>

                </div>

              ) : (

                <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-xl p-4">

                  <div>

                    <p className="font-bold text-green-700">
                      {coupon.code}
                    </p>

                    <p className="text-sm text-green-600">
                      Coupon applied successfully
                    </p>

                  </div>

                  <button
                    type="button"
                    onClick={handleRemoveCoupon}
                    className="text-red-600 font-semibold hover:text-red-700"
                  >
                    Remove
                  </button>

                </div>

              )}

            </div>

            {/* =====================================
                SUMMARY
            ====================================== */}

            <div className="border-t mt-6 pt-6">

              {/* SUBTOTAL */}

              <div className="flex justify-between mb-4">

                <span className="text-gray-500">
                  Subtotal
                </span>

                <span className="font-medium">
                  PKR{" "}
                  {Number(
                    cartTotal
                  ).toLocaleString()}
                </span>

              </div>

              {/* DISCOUNT */}

              {discount > 0 && (

                <div className="flex justify-between mb-4 text-green-600">

                  <span>
                    Discount
                    {coupon?.discountType ===
                    "percentage"
                      ? ` (${coupon.discountValue}%)`
                      : ""}
                  </span>

                  <span className="font-medium">
                    - PKR{" "}
                    {Number(
                      discount
                    ).toLocaleString()}
                  </span>

                </div>

              )}

              {/* PAYMENT */}

              <div className="flex justify-between mb-4">

                <span className="text-gray-500">
                  Payment Method
                </span>

                <span className="font-medium">
                  {paymentMethod === "cod"
                    ? "Cash on Delivery"
                    : "Card Payment"}
                </span>

              </div>

              {/* TOTAL */}

              <div className="flex justify-between items-center">

                <span className="font-bold">
                  Total
                </span>

                <span className="text-xl font-bold">
                  PKR{" "}
                  {Number(
                    finalTotal
                  ).toLocaleString()}
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Checkout;