import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ArrowUpRight, ShoppingBag, Star } from "lucide-react";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { user, token } = useAuth();

  const [isWishlisted, setIsWishlisted] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  // ==============================
  // CHECK WISHLIST
  // ==============================

  useEffect(() => {
    if (!user || !token) {
      setIsWishlisted(false);
      return;
    }

    const checkWishlist = async () => {
      try {
        const response = await fetch(
          "http://https://ecommerce-website-seven-ashen.vercel.app/api/wishlist",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) return;

        const data = await response.json();

        setIsWishlisted(
          data.some(
            (item) =>
              String(item.productId?._id || item.productId) ===
              String(product._id)
          )
        );
      } catch (error) {
        console.error("Wishlist error:", error);
      }
    };

    checkWishlist();
  }, [user, token, product._id]);

  // ==============================
  // TOGGLE WISHLIST
  // ==============================

  const handleWishlist = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user || !token) {
      alert("Please login to use wishlist.");
      return;
    }

    try {
      setWishlistLoading(true);

      const response = await fetch(
        isWishlisted
          ? `http://https://ecommerce-website-seven-ashen.vercel.app/api/wishlist/${product._id}`
          : "http://https://ecommerce-website-seven-ashen.vercel.app/api/wishlist",
        {
          method: isWishlisted ? "DELETE" : "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          ...(isWishlisted
            ? {}
            : {
                body: JSON.stringify({
                  productId: product._id,
                }),
              }),
        }
      );

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Wishlist update failed");
      }

      setIsWishlisted((prev) => !prev);
    } catch (error) {
      console.error("Wishlist error:", error);
      alert(error.message);
    } finally {
      setWishlistLoading(false);
    }
  };

  const isOutOfStock = product.stock === 0;

  return (
    <div className="group">

      {/* ==============================
          IMAGE
      ============================== */}

      <div className="relative h-[300px] overflow-hidden rounded-[22px] bg-[#eee9df] dark:bg-[#19221d]">

        <Link to={`/product/${product._id}`}>

          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="
              w-full
              h-full
              object-cover
              transition-transform
              duration-700
              group-hover:scale-[1.06]
            "
          />

        </Link>

        {/* Image Overlay */}

        <div className="absolute inset-0 bg-gradient-to-t from-[#173f35]/30 via-transparent to-transparent pointer-events-none" />

        {/* ==============================
            BADGE
        ============================== */}

        {(product.featured || isOutOfStock) && (
          <span
            className={`
              absolute
              top-4
              left-4
              px-3
              py-1.5
              rounded-full
              text-[9px]
              font-bold
              uppercase
              tracking-[0.16em]
              backdrop-blur-md
              ${
                isOutOfStock
                  ? "bg-[#173f35] text-white"
                  : "bg-[#fffdf8]/95 text-[#173f35]"
              }
            `}
          >
            {isOutOfStock ? "Out of Stock" : "Featured"}
          </span>
        )}

        {/* ==============================
            WISHLIST
        ============================== */}

        <button
          type="button"
          onClick={handleWishlist}
          disabled={wishlistLoading}
          aria-label="Add to wishlist"
          className={`
            absolute
            top-4
            right-4
            w-10
            h-10
            rounded-full
            flex
            items-center
            justify-center
            backdrop-blur-md
            border
            shadow-sm
            transition-all
            duration-300
            ${
              isWishlisted
                ? "bg-[#173f35] border-[#173f35] text-white"
                : "bg-[#fffdf8]/90 border-white/70 text-[#173f35] hover:bg-[#173f35] hover:text-white hover:border-[#173f35]"
            }
          `}
        >
          {wishlistLoading ? (
            <span className="text-xs">...</span>
          ) : (
            <Heart
              size={17}
              strokeWidth={1.8}
              fill={isWishlisted ? "currentColor" : "none"}
            />
          )}
        </button>

        {/* ==============================
            VIEW PRODUCT
        ============================== */}

        <Link
          to={`/product/${product._id}`}
          className="
            absolute
            bottom-4
            left-4
            right-4
            flex
            items-center
            justify-center
            gap-2
            bg-[#fffdf8]/95
            backdrop-blur-md
            text-[#173f35]
            py-3
            rounded-xl
            text-xs
            font-semibold
            opacity-0
            translate-y-3
            group-hover:opacity-100
            group-hover:translate-y-0
            transition-all
            duration-300
            shadow-lg
          "
        >
          View Product

          <ArrowUpRight size={15} />
        </Link>

      </div>

      {/* ==============================
          PRODUCT INFO
      ============================== */}

      <div className="pt-4">

        {/* Category */}

        <p className="text-[9px] uppercase tracking-[0.22em] font-semibold text-[#718078] dark:text-[#91a39a]">
          {product.category}
        </p>

        {/* Product Name */}

        <Link to={`/product/${product._id}`}>

          <h3 className="
            mt-1.5
            text-[15px]
            font-semibold
            tracking-tight
            text-[#173f35]
            dark:text-white
            line-clamp-1
            hover:text-[#8a6f52]
            transition
          ">
            {product.name}
          </h3>

        </Link>

        {/* ==============================
            RATING
        ============================== */}

        <div className="flex items-center gap-2 mt-2">

          <div className="flex items-center gap-0.5">

            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={12}
                fill="currentColor"
                className="text-[#c79a45]"
              />
            ))}

          </div>

          <span className="text-[11px] text-[#8a9690]">
            {product.rating || 0}
          </span>

        </div>

        {/* ==============================
            PRICE
        ============================== */}

        <div className="flex items-center justify-between mt-2.5">

          <p className="
            text-[17px]
            font-bold
            text-[#173f35]
            dark:text-white
          ">
            PKR {Number(product.price || 0).toLocaleString()}
          </p>

          <span className="text-[10px] text-[#8a9690]">
            Free delivery
          </span>

        </div>

        {/* ==============================
            ADD TO CART
        ============================== */}

        <button
          onClick={() => addToCart(product)}
          disabled={isOutOfStock}
          className="
            group/cart
            w-full
            mt-4
            py-3
            rounded-xl
            bg-[#173f35]
            dark:bg-[#d9eadf]
            text-white
            dark:text-[#173f35]
            text-xs
            font-semibold
            flex
            items-center
            justify-center
            gap-2
            hover:-translate-y-0.5
            hover:shadow-lg
            hover:shadow-[#173f35]/10
            transition-all
            duration-300
            disabled:bg-[#d7dcd8]
            disabled:text-[#7b8580]
            disabled:cursor-not-allowed
            disabled:hover:translate-y-0
          "
        >
          {isOutOfStock ? (
            "Out of Stock"
          ) : (
            <>
              <ShoppingBag
                size={15}
                className="group-hover/cart:translate-y-[-1px] transition-transform"
              />

              Add to Cart
            </>
          )}
        </button>

      </div>

    </div>
  );
}

export default ProductCard;