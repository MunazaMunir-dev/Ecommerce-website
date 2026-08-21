import { Link } from "react-router-dom";

function OrderSuccess() {
  const savedOrder = localStorage.getItem("order");

  const order = savedOrder
    ? JSON.parse(savedOrder)
    : null;

  return (
    <section className="min-h-[75vh] flex items-center justify-center px-6 py-16">

      <div className="max-w-xl w-full text-center">

        {/* Success Icon */}
        <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center text-4xl">
          ✓
        </div>

        {/* Heading */}
        <h1 className="text-4xl font-bold mt-8">
          Order Placed Successfully!
        </h1>

        <p className="text-gray-500 mt-4 leading-7">
          Thank you for shopping with ShopEase.
          Your order has been received successfully.
        </p>


        {/* Order Details */}
        {order && (
          <div className="mt-8 border rounded-2xl p-6 text-left">

            <div className="flex justify-between gap-4">
              <span className="text-gray-500">
                Order ID
              </span>

              <span className="font-semibold">
                #{order._id?.slice(-8)}
              </span>
            </div>


            <div className="flex justify-between mt-4 gap-4">
              <span className="text-gray-500">
                Payment
              </span>

              <span className="font-medium">
                {order.paymentMethod === "cod"
                  ? "Cash on Delivery"
                  : "Card Payment"}
              </span>
            </div>


            <div className="flex justify-between mt-4 gap-4">
              <span className="text-gray-500">
                Status
              </span>

              <span className="font-medium">
                {order.orderStatus || "Pending"}
              </span>
            </div>


            <div className="border-t mt-5 pt-5 flex justify-between">

              <span className="font-bold">
                Total
              </span>

              <span className="font-bold text-xl">
                PKR{" "}
                {Number(
                  order.total || 0
                ).toLocaleString()}
              </span>

            </div>

          </div>
        )}


        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">

          <Link
            to="/my-orders"
            className="bg-black text-white px-8 py-3 rounded-full hover:bg-gray-800 transition"
          >
            View My Orders
          </Link>

          <Link
            to="/shop"
            className="border border-black px-8 py-3 rounded-full hover:bg-black hover:text-white transition"
          >
            Continue Shopping
          </Link>

        </div>

      </div>

    </section>
  );
}

export default OrderSuccess;