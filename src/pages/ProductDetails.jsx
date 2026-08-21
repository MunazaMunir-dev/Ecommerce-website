import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

import AIRecommendations from "../components/AIRecommendations";

function ProductDetails() {
  const { id } = useParams();

  const { addToCart } = useCart();
  const { user, token } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [quantity, setQuantity] = useState(1);

  // ==========================================
  // REVIEWS
  // ==========================================

  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");

  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState("");
  const [reviewSuccess, setReviewSuccess] = useState("");

  // ==========================================
  // FETCH PRODUCT
  // ==========================================

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        if (!id) {
          throw new Error("Product ID is missing");
        }

        const response = await fetch(
          `http://https://ecommerce-website-seven-ashen.vercel.app/api/products/${id}`
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Product not found"
          );
        }

        setProduct(data);
        setQuantity(1);
      } catch (error) {
        console.error("Product fetch error:", error);

        setError(
          error.message || "Unable to load product"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // ==========================================
  // FETCH REVIEWS
  // ==========================================

  const fetchReviews = async () => {
    try {
      setReviewsLoading(true);

      if (!id) {
        setReviews([]);
        return;
      }

      const response = await fetch(
        `http://https://ecommerce-website-seven-ashen.vercel.app/api/reviews/product/${id}`
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to fetch reviews"
        );
      }

      setReviews(data.reviews || []);
    } catch (error) {
      console.error("Reviews fetch error:", error);

      setReviews([]);
    } finally {
      setReviewsLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [id]);

  // ==========================================
  // ADD REVIEW
  // ==========================================

  const handleSubmitReview = async (e) => {
    e.preventDefault();

    setReviewError("");
    setReviewSuccess("");

    if (!user || !token) {
      setReviewError(
        "Please login to write a review."
      );
      return;
    }

    if (!comment.trim()) {
      setReviewError(
        "Please write a review."
      );
      return;
    }

    if (rating < 1 || rating > 5) {
      setReviewError(
        "Please select a rating."
      );
      return;
    }

    try {
      setReviewLoading(true);

      const userId = user._id || user.id;

      const response = await fetch(
        "http://https://ecommerce-website-seven-ashen.vercel.app/api/reviews",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify({
            productId: id,
            userId,
            userName: user.name,
            rating,
            comment: comment.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to add review"
        );
      }

      setReviewSuccess(
        "Your review has been added successfully!"
      );

      setComment("");
      setRating(5);

      await fetchReviews();
    } catch (error) {
      console.error(
        "Review submit error:",
        error
      );

      setReviewError(
        error.message ||
          "Failed to add review"
      );
    } finally {
      setReviewLoading(false);
    }
  };

  // ==========================================
  // DELETE REVIEW
  // ==========================================

  const handleDeleteReview = async (reviewId) => {
    if (!token) {
      return;
    }

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this review?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(
        `http://https://ecommerce-website-seven-ashen.vercel.app/api/reviews/${reviewId}`,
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
          data.message ||
            "Failed to delete review"
        );
      }

      setReviews((previous) =>
        previous.filter(
          (review) =>
            review._id !== reviewId
        )
      );
    } catch (error) {
      console.error(
        "Delete review error:",
        error
      );

      alert(
        error.message ||
          "Failed to delete review"
      );
    }
  };

  // ==========================================
  // AVERAGE RATING
  // ==========================================

  const averageRating =
    reviews.length > 0
      ? (
          reviews.reduce(
            (sum, review) =>
              sum + Number(review.rating || 0),
            0
          ) / reviews.length
        ).toFixed(1)
      : "0.0";

  // ==========================================
  // ADD TO CART
  // ==========================================

  const handleAddToCart = () => {
    if (!product || product.stock <= 0) {
      return;
    }

    addToCart(product, quantity);
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center">
        <p className="text-gray-500 dark:text-gray-400">
          Loading product...
        </p>
      </div>
    );
  }

  // ==========================================
  // ERROR
  // ==========================================

  if (error || !product) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center px-6">
        <div className="text-center">
          <p className="text-red-500 text-lg">
            {error || "Product not found"}
          </p>

          <p className="text-gray-500 mt-3 text-sm">
            Product ID: {id || "Missing"}
          </p>
        </div>
      </div>
    );
  }

  // ==========================================
  // UI
  // ==========================================

  return (
    <section className="py-16 bg-white dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">

        {/* ==========================================
            PRODUCT DETAILS
        ========================================== */}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

          {/* IMAGE */}

          <div className="bg-gray-100 dark:bg-gray-900 rounded-2xl overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-[550px] object-cover"
            />
          </div>

          {/* DETAILS */}

          <div className="flex flex-col justify-center">

            {/* CATEGORY */}

            <p className="text-sm text-gray-400 dark:text-gray-500 uppercase tracking-wider">
              {product.category}
            </p>

            {/* NAME */}

            <h1 className="text-4xl font-bold mt-3 text-gray-900 dark:text-white">
              {product.name}
            </h1>

            {/* RATING */}

            <div className="flex items-center gap-2 mt-4">

              <span className="text-yellow-500 text-xl">
                ★
              </span>

              <span className="text-gray-500 dark:text-gray-400">
                {averageRating}
              </span>

              <span className="text-sm text-gray-400">
                ({reviews.length} reviews)
              </span>

            </div>

            {/* PRICE */}

            <p className="text-3xl font-bold mt-6 text-gray-900 dark:text-white">
              PKR{" "}
              {Number(
                product.price || 0
              ).toLocaleString()}
            </p>

            {/* DESCRIPTION */}

            <p className="text-gray-600 dark:text-gray-300 leading-7 mt-6">
              {product.description}
            </p>

            {/* STOCK */}

            <p className="text-sm text-gray-500 dark:text-gray-400 mt-5">
              {product.stock > 0
                ? `${product.stock} items available`
                : "Out of stock"}
            </p>

            {/* QUANTITY */}

            <div className="flex items-center gap-4 mt-6">

              <span className="font-medium text-gray-900 dark:text-white">
                Quantity
              </span>

              <div className="flex items-center border border-gray-300 dark:border-gray-700 rounded-lg overflow-hidden">

                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) =>
                      Math.max(1, q - 1)
                    )
                  }
                  disabled={product.stock <= 0}
                  className="px-4 py-2 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-40"
                >
                  −
                </button>

                <span className="px-4 text-gray-900 dark:text-white">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) =>
                      Math.min(
                        product.stock,
                        q + 1
                      )
                    )
                  }
                  disabled={
                    product.stock <= 0 ||
                    quantity >= product.stock
                  }
                  className="px-4 py-2 text-gray-900 dark:text-white hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-40"
                >
                  +
                </button>

              </div>
            </div>

            {/* ADD TO CART */}

            <button
              type="button"
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className="w-full mt-8 bg-black dark:bg-white text-white dark:text-black py-4 rounded-xl font-medium hover:bg-gray-800 dark:hover:bg-gray-200 disabled:bg-gray-400 dark:disabled:bg-gray-700 transition"
            >
              {product.stock <= 0
                ? "Out of Stock"
                : "Add to Cart"}
            </button>

          </div>
        </div>

        {/* ==========================================
            REVIEWS SECTION
        ========================================== */}

        <div className="mt-24 border-t border-gray-200 dark:border-gray-800 pt-16">

          {/* HEADER */}

          <div className="mb-10">

            <p className="text-sm uppercase tracking-widest text-gray-400">
              Customer Feedback
            </p>

            <h2 className="text-3xl font-bold mt-2 text-gray-900 dark:text-white">
              Reviews & Ratings
            </h2>

            <div className="flex items-center gap-3 mt-4">

              <span className="text-3xl font-bold text-gray-900 dark:text-white">
                {averageRating}
              </span>

              <div>

                <div className="text-yellow-500 text-xl">
                  {"★".repeat(
                    Math.round(
                      Number(averageRating)
                    )
                  )}

                  <span className="text-gray-300 dark:text-gray-700">
                    {"★".repeat(
                      5 -
                        Math.round(
                          Number(averageRating)
                        )
                    )}
                  </span>
                </div>

                <p className="text-sm text-gray-500">
                  Based on {reviews.length} review
                  {reviews.length !== 1
                    ? "s"
                    : ""}
                </p>

              </div>

            </div>
          </div>

          {/* REVIEW FORM */}

          {user ? (
            <form
              onSubmit={handleSubmitReview}
              className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 mb-10"
            >

              <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                Write a Review
              </h3>

              {/* STAR SELECTOR */}

              <div className="mt-5">

                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Your Rating
                </p>

                <div className="flex gap-2">

                  {[1, 2, 3, 4, 5].map(
                    (star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() =>
                          setRating(star)
                        }
                        className={`text-3xl transition ${
                          star <= rating
                            ? "text-yellow-400"
                            : "text-gray-300 dark:text-gray-600"
                        }`}
                      >
                        ★
                      </button>
                    )
                  )}

                </div>
              </div>

              {/* COMMENT */}

              <textarea
                value={comment}
                onChange={(e) =>
                  setComment(e.target.value)
                }
                placeholder="Share your experience with this product..."
                rows="4"
                maxLength="500"
                className="w-full mt-5 px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-950 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-black dark:focus:ring-white resize-none"
              />

              <div className="text-right text-xs text-gray-400 mt-1">
                {comment.length}/500
              </div>

              {/* ERROR */}

              {reviewError && (
                <p className="text-red-500 text-sm mt-3">
                  {reviewError}
                </p>
              )}

              {/* SUCCESS */}

              {reviewSuccess && (
                <p className="text-green-600 text-sm mt-3">
                  {reviewSuccess}
                </p>
              )}

              {/* SUBMIT */}

              <button
                type="submit"
                disabled={reviewLoading}
                className="mt-5 px-7 py-3 rounded-xl bg-black dark:bg-white text-white dark:text-black font-semibold disabled:opacity-50"
              >
                {reviewLoading
                  ? "Submitting..."
                  : "Submit Review"}
              </button>

            </form>
          ) : (
            <div className="bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 mb-10">
              <p className="text-gray-600 dark:text-gray-300">
                Please login to write a review.
              </p>
            </div>
          )}

          {/* REVIEWS LIST */}

          <div>

            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Customer Reviews
            </h3>

            {reviewsLoading ? (
              <p className="text-gray-500">
                Loading reviews...
              </p>
            ) : reviews.length === 0 ? (
              <div className="border border-dashed border-gray-300 dark:border-gray-700 rounded-2xl p-10 text-center">

                <div className="text-4xl mb-3">
                  ⭐
                </div>

                <p className="font-semibold text-gray-900 dark:text-white">
                  No reviews yet
                </p>

                <p className="text-gray-500 mt-1">
                  Be the first to review this product.
                </p>

              </div>
            ) : (
              <div className="space-y-5">

                {reviews.map((review) => {

                  const reviewUserId =
                    review.userId?._id ||
                    review.userId;

                  const currentUserId =
                    user?._id || user?.id;

                  const isOwner =
                    String(reviewUserId) ===
                    String(currentUserId);

                  const reviewRating = Math.min(
                    5,
                    Math.max(
                      0,
                      Number(review.rating || 0)
                    )
                  );

                  return (
                    <div
                      key={review._id}
                      className="border border-gray-200 dark:border-gray-800 rounded-2xl p-6"
                    >

                      {/* USER */}

                      <div className="flex items-start justify-between gap-4">

                        <div className="flex items-center gap-3">

                          <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center font-bold text-gray-700 dark:text-gray-200">
                            {review.userName
                              ?.charAt(0)
                              .toUpperCase() || "U"}
                          </div>

                          <div>

                            <p className="font-semibold text-gray-900 dark:text-white">
                              {review.userName ||
                                "Anonymous"}
                            </p>

                            <p className="text-xs text-gray-400">
                              {review.createdAt
                                ? new Date(
                                    review.createdAt
                                  ).toLocaleDateString()
                                : ""}
                            </p>

                          </div>

                        </div>

                        {/* DELETE */}

                        {isOwner && (
                          <button
                            type="button"
                            onClick={() =>
                              handleDeleteReview(
                                review._id
                              )
                            }
                            className="text-sm text-red-500 hover:underline"
                          >
                            Delete
                          </button>
                        )}

                      </div>

                      {/* RATING */}

                      <div className="text-yellow-500 mt-4">

                        {"★".repeat(
                          reviewRating
                        )}

                        <span className="text-gray-300 dark:text-gray-600">
                          {"★".repeat(
                            5 - reviewRating
                          )}
                        </span>

                      </div>

                      {/* COMMENT */}

                      <p className="text-gray-600 dark:text-gray-300 mt-3 leading-7">
                        {review.comment}
                      </p>

                    </div>
                  );
                })}

              </div>
            )}

          </div>
        </div>

        {/* ==========================================
            AI RECOMMENDATIONS
        ========================================== */}

        <AIRecommendations
          currentProduct={product}
        />

      </div>
    </section>
  );
}

export default ProductDetails;
