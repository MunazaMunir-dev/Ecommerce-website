import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

function AIRecommendations({ currentProduct }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecommendations = async () => {
      if (!currentProduct) return;

      try {
        setLoading(true);

        const response = await fetch(
          "http://https://ecommerce-website-seven-ashen.vercel.app/api/products"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        // Remove current product
        const otherProducts = data.filter(
          (product) =>
            String(product._id) !== String(currentProduct._id)
        );

        // Products from same category
        const sameCategory = otherProducts.filter(
          (product) =>
            product.category?.toLowerCase() ===
            currentProduct.category?.toLowerCase()
        );

        // Products from other categories
        const otherCategories = otherProducts.filter(
          (product) =>
            product.category?.toLowerCase() !==
            currentProduct.category?.toLowerCase()
        );

        const shuffle = (array) => {
          return [...array].sort(() => Math.random() - 0.5);
        };

        let recommendations = [
          ...shuffle(sameCategory).slice(0, 2),
          ...shuffle(otherCategories).slice(0, 2),
        ];

        // Fill remaining slots if needed
        if (recommendations.length < 4) {
          const remaining = shuffle(
            otherProducts.filter(
              (product) =>
                !recommendations.some(
                  (item) =>
                    String(item._id) === String(product._id)
                )
            )
          );

          recommendations.push(
            ...remaining.slice(
              0,
              4 - recommendations.length
            )
          );
        }

        setProducts(recommendations.slice(0, 4));
      } catch (error) {
        console.error("Recommendation Error:", error);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [currentProduct]);

  // Don't show anything while there is no product
  if (!currentProduct) {
    return null;
  }

  return (
    <section className="py-16 md:py-20 bg-white dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* HEADER */}

        <div className="flex items-end justify-between gap-6 mb-9">

          <div>
            <p className="text-xs uppercase tracking-[0.25em] font-semibold text-gray-400 dark:text-gray-500">
              You may also like
            </p>

            <h2 className="mt-2 text-3xl md:text-4xl font-black tracking-tight text-gray-900 dark:text-white">
              Complete Your Look
            </h2>
          </div>

        </div>

        {/* LOADING */}

        {loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">

            {[1, 2, 3, 4].map((item) => (
              <div key={item} className="animate-pulse">

                <div className="h-[280px] sm:h-[330px] rounded-2xl bg-gray-100 dark:bg-gray-900" />

                <div className="mt-4 h-3 w-20 bg-gray-100 dark:bg-gray-900 rounded" />

                <div className="mt-3 h-5 w-32 bg-gray-100 dark:bg-gray-900 rounded" />

                <div className="mt-3 h-5 w-24 bg-gray-100 dark:bg-gray-900 rounded" />

              </div>
            ))}

          </div>
        ) : products.length === 0 ? (
          <div className="py-10 text-center text-sm text-gray-500 dark:text-gray-400">
            No recommendations available.
          </div>
        ) : (

          /* PRODUCTS */

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-10">

            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
              />
            ))}

          </div>

        )}

      </div>
    </section>
  );
}

export default AIRecommendations;