import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart();

  if (cart.length === 0) {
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
            Looks like you haven't added anything yet.
          </p>

          <Link
            to="/shop"
            className="inline-block mt-6 bg-black text-white px-8 py-3 rounded-full"
          >
            Continue Shopping
          </Link>

        </div>
      </section>
    );
  }

  return (
    <section className="py-16">

      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="mb-10">

          <p className="text-sm uppercase tracking-widest text-gray-400">
            Shopping Cart
          </p>

          <h1 className="text-4xl font-bold mt-2">
            Your Cart
          </h1>

        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-5">

            {cart.map((item) => (

              <div
                key={item._id || item.id}
                className="flex gap-5 border rounded-2xl p-5 bg-white"
              >

                {/* Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-28 h-28 object-cover rounded-xl bg-gray-100"
                />

                {/* Info */}
                <div className="flex-1">

                  <div className="flex justify-between gap-4">

                    <div>
                      <p className="text-sm text-gray-400">
                        {item.category}
                      </p>

                      <h2 className="font-semibold text-lg mt-1">
                        {item.name}
                      </h2>
                    </div>

                    <button
                      onClick={() =>
                        removeFromCart(item._id || item.id)
                      }
                      className="text-gray-400 hover:text-red-500"
                    >
                      ✕
                    </button>

                  </div>

                  {/* Price */}
                  <p className="font-bold mt-3">
                    PKR {item.price.toLocaleString()}
                  </p>

                  {/* Quantity */}
                  <div className="flex items-center justify-between mt-4">

                    <div className="flex items-center border rounded-lg">

                      <button
                        onClick={() =>
                          updateQuantity(
                            item._id || item.id,
                            item.quantity - 1
                          )
                        }
                        disabled={item.quantity <= 1}
                        className="px-4 py-2 disabled:opacity-30"
                      >
                        −
                      </button>

                      <span className="px-4">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(
                            item._id || item.id,
                            item.quantity + 1
                          )
                        }
                        className="px-4 py-2"
                      >
                        +
                      </button>

                    </div>

                    <p className="font-semibold">
                      PKR{" "}
                      {(
                        item.price * item.quantity
                      ).toLocaleString()}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

          {/* Summary */}
          <div className="border rounded-2xl p-6 h-fit">

            <h2 className="text-xl font-bold">
              Order Summary
            </h2>

            <div className="flex justify-between mt-6 text-gray-600">
              <span>Subtotal</span>

              <span>
                PKR {cartTotal.toLocaleString()}
              </span>
            </div>

            <div className="flex justify-between mt-3 text-gray-600">
              <span>Shipping</span>

              <span>
                Free
              </span>
            </div>

            <div className="border-t mt-6 pt-6 flex justify-between">

              <span className="font-bold">
                Total
              </span>

              <span className="font-bold text-xl">
                PKR {cartTotal.toLocaleString()}
              </span>

            </div>

            <Link
              to="/checkout"
              className="block text-center bg-black text-white py-4 rounded-xl mt-6 font-medium hover:bg-gray-800"
            >
              Proceed to Checkout
            </Link>

            <Link
              to="/shop"
              className="block text-center text-sm text-gray-500 mt-4 hover:text-black"
            >
              Continue Shopping
            </Link>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Cart;