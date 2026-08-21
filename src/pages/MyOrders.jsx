import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function MyOrders() {
  const { user, token } = useAuth();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  useEffect(() => {
    const fetchOrders = async () => {

      if (!user?.id || !token) {
        setLoading(false);
        return;
      }

      try {

        const response = await fetch(
          `http://https://ecommerce-website-seven-ashen.vercel.app/api/orders/my-orders/${user.id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );


        const data = await response.json();


        if (!response.ok) {
          throw new Error(
            data.message ||
            "Failed to fetch orders"
          );
        }


       setOrders(Array.isArray(data) ? data : []);

      } catch (error) {

        console.error(
          "Orders Error:",
          error
        );

        setError(
          error.message ||
          "Unable to load orders"
        );

      } finally {

        setLoading(false);
      }
    };


    fetchOrders();

  }, [user, token]);


  // ==========================================
  // NOT LOGGED IN
  // ==========================================

  if (!user || !token) {
    return (
      <section className="min-h-[70vh] flex items-center justify-center px-6">

        <div className="text-center">

          <div className="text-6xl mb-6">
            📦
          </div>

          <h1 className="text-3xl font-bold">
            Please Login
          </h1>

          <p className="text-gray-500 mt-3">
            Login to view your orders.
          </p>

          <Link
            to="/login"
            className="inline-block mt-6 bg-black text-white px-8 py-3 rounded-full"
          >
            Login
          </Link>

        </div>

      </section>
    );
  }


  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">

        <p className="text-gray-500">
          Loading your orders...
        </p>

      </div>
    );
  }


  // ==========================================
  // ERROR
  // ==========================================

  if (error) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center">

        <p className="text-red-500">
          {error}
        </p>

      </div>
    );
  }


  return (
    <section className="py-16">

      <div className="max-w-6xl mx-auto px-6">


        {/* HEADER */}

        <div className="mb-10">

          <p className="text-sm uppercase tracking-widest text-gray-400">
            Account
          </p>

          <h1 className="text-4xl font-bold mt-2">
            My Orders
          </h1>

          <p className="text-gray-500 mt-3">
            Track and view your previous orders.
          </p>

        </div>


        {/* NO ORDERS */}

        {orders.length === 0 ? (

          <div className="text-center py-20 border rounded-2xl">

            <div className="text-6xl mb-6">
              📦
            </div>

            <h2 className="text-2xl font-bold">
              No Orders Yet
            </h2>

            <p className="text-gray-500 mt-3">
              You haven't placed any orders yet.
            </p>

            <Link
              to="/shop"
              className="inline-block mt-6 bg-black text-white px-8 py-3 rounded-full"
            >
              Start Shopping
            </Link>

          </div>

        ) : (


          /* ORDERS */

          <div className="space-y-6">

            {orders.map((order) => (

              <div
                key={order._id}
                className="border border-gray-200 rounded-2xl p-6"
              >


                {/* ORDER HEADER */}

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                  <div>

                    <p className="text-sm text-gray-400">
                      Order ID
                    </p>

                    <p className="font-semibold">
                      #{order._id.slice(-8)}
                    </p>

                  </div>


                  <div>

                    <p className="text-sm text-gray-400">
                      Date
                    </p>

                    <p className="font-medium">
                      {new Date(
                        order.createdAt
                      ).toLocaleDateString()}
                    </p>

                  </div>


                  <div>

                    <p className="text-sm text-gray-400">
                      Status
                    </p>

                    <span className="inline-block mt-1 px-3 py-1 rounded-full bg-gray-100 text-sm">
                      {order.orderStatus}
                    </span>

                  </div>


                  <div>

                    <p className="text-sm text-gray-400">
                      Payment
                    </p>

                    <p className="font-medium">
                      {order.paymentMethod === "cod"
                        ? "Cash on Delivery"
                        : "Card"}
                    </p>

                  </div>


                  <div>

                    <p className="text-sm text-gray-400">
                      Total
                    </p>

                    <p className="font-bold">
                      PKR{" "}
                      {Number(
                        order.total
                      ).toLocaleString()}
                    </p>

                  </div>

                </div>


                {/* PRODUCTS */}

                <div className="border-t mt-6 pt-6 space-y-4">

                  {order.products.map(
                    (product, index) => (

                      <div
                        key={index}
                        className="flex items-center gap-4"
                      >

                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-16 h-16 object-cover rounded-xl bg-gray-100"
                        />


                        <div className="flex-1">

                          <h3 className="font-medium">
                            {product.name}
                          </h3>

                          <p className="text-sm text-gray-500">
                            Qty: {product.quantity}
                          </p>

                        </div>


                        <p className="font-semibold">
                          PKR{" "}
                          {(
                            Number(product.price) *
                            Number(product.quantity)
                          ).toLocaleString()}
                        </p>

                      </div>

                    )
                  )}

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </section>
  );
}

export default MyOrders;