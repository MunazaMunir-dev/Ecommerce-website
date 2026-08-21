
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

function Wishlist() {
  const { user, token } = useAuth();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ==========================================
  // FETCH WISHLIST
  // ==========================================

  const fetchWishlist = async () => {
    if (!user || !token) {
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://https://ecommerce-website-seven-ashen.vercel.app/api/wishlist",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to fetch wishlist"
        );
      }

      setWishlist(data);
    } catch (error) {
      console.error("Wishlist fetch error:", error);

      setError(
        error.message || "Unable to load wishlist"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, [user, token]);

  // ==========================================
  // REMOVE FROM WISHLIST
  // ==========================================

  const handleRemove = async (productId) => {
    if (!token) return;

    try {
      const response = await fetch(
        `http://https://ecommerce-website-seven-ashen.vercel.app/api/wishlist/${productId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to remove product"
        );
      }

      setWishlist((previous) =>
        previous.filter(
          (item) =>
            String(item.productId?._id) !==
            String(productId)
        )
      );
    } catch (error) {
      console.error("Remove wishlist error:", error);

      alert(
        error.message ||
          "Failed to remove from wishlist"
      );
    }
  };

  // ==========================================
  // ADD TO CART
  // ==========================================

  const handleAddToCart = (product) => {
    addToCart(product);

    // Optional: remove after adding to cart
    // handleRemove(product._id);
  };

  // ==========================================
  // NOT LOGGED IN
  // ==========================================

  if (!user || !token) {
    return (
      <section className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center px-6">
        <div className="text-center max-w-md">

          <div className="text-7xl mb-6">
            ♡
          </div>

          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Your Wishlist
          </h1>

          <p className="text-gray-500 dark:text-gray-400 mt-3">
            Login to save your favorite products.
          </p>

          <button
            onClick={() => navigate("/login")}
            className="mt-7 px-8 py-3 rounded-xl bg-black dark:bg-white text-white dark:text-black font-semibold hover:opacity-80 transition"
          >
            Login
          </button>

        </div>
      </section>
    );
  }

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <section className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center">
        <p className="text-gray-500 dark:text-gray-400">
          Loading wishlist...
        </p>
      </section>
    );
  }

  // ==========================================
  // ERROR
  // ==========================================

  if (error) {
    return (
      <section className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center px-6">
        <div className="text-center">

          <p className="text-red-500">
            {error}
          </p>

          <button
            onClick={fetchWishlist}
            className="mt-5 px-6 py-3 rounded-xl bg-black dark:bg-white text-white dark:text-black"
          >
            Try Again
          </button>

        </div>
      </section>
    );
  }

  // ==========================================
  // EMPTY WISHLIST
  // ==========================================

  if (wishlist.length === 0) {
    return (
      <section className="min-h-screen bg-white dark:bg-gray-950 py-20 transition-colors duration-300">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <div className="text-7xl mb-6">
            ♡
          </div>

          <p className="text-sm uppercase tracking-[3px] text-gray-400">
            Your Collection
          </p>

          <h1 className="text-4xl font-bold mt-3 text-gray-900 dark:text-white">
            Your Wishlist is Empty
          </h1>

          <p className="text-gray-500 dark:text-gray-400 mt-4 max-w-md mx-auto">
            Save products you love and come back to them
            anytime.
          </p>

          <Link
            to="/shop"
            className="inline-block mt-8 px-8 py-4 rounded-xl bg-black dark:bg-white text-white dark:text-black font-semibold hover:opacity-80 transition"
          >
            Explore Products
          </Link>

        </div>

      </section>
    );
  }

  // ==========================================
  // WISHLIST PAGE
  // ==========================================

  return (
    <section className="min-h-screen bg-white dark:bg-gray-950 py-16 transition-colors duration-300">

      <div className="max-w-6xl mx-auto px-6">

        {/* HEADER */}

        <div className="mb-12">

          <p className="text-sm uppercase tracking-[3px] text-gray-400">
            Saved Items
          </p>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">

            <div>

              <h1 className="text-4xl font-bold mt-3 text-gray-900 dark:text-white">
                My Wishlist
              </h1>

              <p className="text-gray-500 dark:text-gray-400 mt-3">
                {wishlist.length}{" "}
                {wishlist.length === 1
                  ? "item"
                  : "items"}{" "}
                saved
              </p>

            </div>

            <Link
              to="/shop"
              className="text-sm font-semibold text-gray-700 dark:text-gray-300 hover:underline"
            >
              Continue Shopping →
            </Link>

          </div>

        </div>

        {/* WISHLIST GRID */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {wishlist.map((item) => {

            const product = item.productId;

            if (!product) return null;

            return (
              <div
                key={item._id}
                className="group border border-gray-200 dark:border-gray-800 rounded-3xl overflow-hidden bg-white dark:bg-gray-900"
              >

                {/* IMAGE */}

                <div className="relative h-[330px] overflow-hidden bg-gray-100 dark:bg-gray-800">

                  <Link
                    to={`/product/${product._id}`}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>

                  {/* REMOVE */}

                  <button
                    onClick={() =>
                      handleRemove(product._id)
                    }
                    className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/95 dark:bg-gray-950/95 text-red-500 flex items-center justify-center shadow-lg hover:scale-110 transition"
                    title="Remove from Wishlist"
                  >
                    ♥
                  </button>

                </div>

                {/* PRODUCT INFO */}

                <div className="p-5">

                  <p className="text-xs uppercase tracking-[2px] text-gray-400">
                    {product.category}
                  </p>

                  <Link
                    to={`/product/${product._id}`}
                  >
                    <h2 className="text-xl font-semibold mt-2 text-gray-900 dark:text-white hover:underline">
                      {product.name}
                    </h2>
                  </Link>

                  {/* RATING */}

                  <div className="flex items-center gap-2 mt-3">

                    <span className="text-yellow-400">
                      ★★★★★
                    </span>

                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {product.rating || 0}
                    </span>

                  </div>

                  {/* PRICE */}

                  <p className="text-2xl font-bold mt-4 text-gray-900 dark:text-white">
                    PKR{" "}
                    {Number(
                      product.price || 0
                    ).toLocaleString()}
                  </p>

                  {/* ACTIONS */}

                  <div className="flex gap-3 mt-5">

                    <button
                      onClick={() =>
                        handleAddToCart(product)
                      }
                      disabled={product.stock === 0}
                      className="flex-1 py-3 rounded-xl bg-black dark:bg-white text-white dark:text-black font-semibold hover:opacity-80 transition disabled:bg-gray-400 disabled:cursor-not-allowed"
                    >
                      {product.stock === 0
                        ? "Out of Stock"
                        : "Add to Cart"}
                    </button>

                    <Link
                      to={`/product/${product._id}`}
                      className="px-5 py-3 rounded-xl border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                    >
                      View
                    </Link>

                  </div>

                </div>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}

export default Wishlist;
