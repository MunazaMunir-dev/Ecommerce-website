import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "./ProductCard";

function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
         "https://ecommerce-website-seven-ashen.vercel.app/api/products"
         );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        const featuredProducts = data
          .filter((product) => product.featured === true)
          .slice(0, 8);

        setProducts(featuredProducts);
      } catch (error) {
        console.error("Featured Products Error:", error);
        setError("Unable to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  /* =========================
     LOADING
  ========================= */

  if (loading) {
    return (
      <section className="py-20 md:py-24 bg-[#faf8f3] dark:bg-[#0f1512]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">

          {/* Loading Header */}
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="h-8 w-32 mx-auto bg-[#e6e1d7] dark:bg-[#243029] rounded-full animate-pulse" />

            <div className="h-12 w-80 max-w-full mx-auto bg-[#e6e1d7] dark:bg-[#243029] rounded-xl mt-6 animate-pulse" />

            <div className="h-4 w-96 max-w-full mx-auto bg-[#e6e1d7] dark:bg-[#243029] rounded mt-5 animate-pulse" />
          </div>

          {/* Loading Products */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 md:gap-x-7 gap-y-12">
            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="animate-pulse">

                <div className="h-[280px] md:h-[340px] bg-[#e6e1d7] dark:bg-[#1b231f] rounded-2xl" />

                <div className="h-3 w-20 bg-[#e6e1d7] dark:bg-[#243029] rounded mt-5" />

                <div className="h-5 w-36 bg-[#e6e1d7] dark:bg-[#243029] rounded mt-3" />

                <div className="h-4 w-24 bg-[#e6e1d7] dark:bg-[#243029] rounded mt-3" />

              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  /* =========================
     ERROR
  ========================= */

  if (error) {
    return (
      <section className="py-20 bg-[#faf8f3] dark:bg-[#0f1512]">
        <div className="max-w-7xl mx-auto px-6 text-center">

          <div className="w-14 h-14 mx-auto rounded-full bg-[#eee8df] dark:bg-[#1c2922] flex items-center justify-center text-[#8a6f52] text-xl">
            !
          </div>

          <p className="mt-4 text-sm font-medium text-red-500">
            {error}
          </p>

        </div>
      </section>
    );
  }

  return (
    <section className="relative py-20 md:py-24 bg-[#faf8f3] dark:bg-[#0f1512] transition-colors duration-500 overflow-hidden">

      {/* Background Decorations */}

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[180px] bg-[#dce8df]/50 dark:bg-[#1c3027]/30 blur-3xl rounded-full pointer-events-none" />

      <div className="absolute -left-32 top-40 w-72 h-72 rounded-full bg-[#eadfce]/30 dark:bg-[#1c2922]/20 blur-3xl pointer-events-none" />

      <div className="absolute -right-32 bottom-20 w-72 h-72 rounded-full bg-[#dce8df]/30 dark:bg-[#1c3027]/20 blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8">

        {/* =========================
            HEADER
        ========================= */}

        <div className="relative text-center max-w-3xl mx-auto mb-14">

          {/* Label */}
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#fffdf8] dark:bg-[#151d18] border border-[#dddcd3] dark:border-[#304139] shadow-sm">

            <span className="w-1.5 h-1.5 rounded-full bg-[#8a6f52]" />

            <span className="text-[10px] uppercase tracking-[0.28em] font-semibold text-[#587067] dark:text-[#a9beb4]">
              Our Edit
            </span>

            <span className="w-1.5 h-1.5 rounded-full bg-[#8a6f52]" />

          </div>

          {/* Heading */}
          <h2 className="mt-7 text-[42px] sm:text-[50px] md:text-[58px] font-semibold leading-[1.02] tracking-[-0.045em] text-[#173f35] dark:text-[#edf4ef]">
            Discover what's

            <span className="block mt-2 font-serif italic font-normal text-[#8a6f52] dark:text-[#c9ad8b]">
              everyone’s loving.
            </span>
          </h2>

          {/* Description */}
          <p className="mt-6 max-w-xl mx-auto text-sm md:text-[15px] leading-7 text-[#6f7d76] dark:text-[#aebdb5]">
            A carefully curated selection of our most-loved pieces,
            chosen to bring effortless style into your everyday.
          </p>

          {/* Divider */}
          <div className="flex items-center justify-center gap-3 mt-7">

            <span className="w-12 h-px bg-[#c8c9bd] dark:bg-[#40544a]" />

            <span className="text-[#8a6f52] text-xs">
              ✦
            </span>

            <span className="w-12 h-px bg-[#c8c9bd] dark:bg-[#40544a]" />

          </div>
        </div>

        {/* =========================
            PRODUCTS
        ========================= */}

        {products.length === 0 ? (
          <div className="py-20 text-center border border-dashed border-[#d5d5ca] dark:border-[#304139] rounded-3xl">

            <div className="text-3xl text-[#b4bdb7]">
              ♡
            </div>

            <p className="mt-4 text-sm text-[#7b8982] dark:text-[#91a39a]">
              No featured products available right now.
            </p>

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 mt-5 text-sm font-semibold text-[#173f35] dark:text-[#d9eadf] hover:gap-3 transition-all"
            >
              Browse our collection
              <span>→</span>
            </Link>

          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-x-5 md:gap-x-7 gap-y-12">

            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
              />
            ))}

          </div>
        )}

        {/* =========================
            BOTTOM LINK
        ========================= */}

        {products.length > 0 && (
          <div className="mt-14 pt-8 border-t border-[#dddcd3] dark:border-[#304139] flex justify-center">

            <Link
              to="/shop"
              className="
                group
                inline-flex
                items-center
                gap-3
                text-sm
                font-semibold
                text-[#173f35]
                dark:text-[#d9eadf]
                hover:text-[#8a6f52]
                dark:hover:text-[#c9ad8b]
                transition-colors
              "
            >
              Discover the full collection

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>

          </div>
        )}

      </div>
    </section>
  );
}

export default FeaturedProducts;