import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";

function Shop() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams] = useSearchParams();

  // ==========================================
  // SEARCH
  // ==========================================

  const searchQuery =
    searchParams.get("search")?.trim().toLowerCase() || "";


  // ==========================================
  // FILTERS
  // ==========================================

  const [category, setCategory] = useState("All");

  const [sortBy, setSortBy] = useState("default");


  // ==========================================
  // FETCH PRODUCTS
  // ==========================================

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "http://https://ecommerce-website-seven-ashen.vercel.app/api/products"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        setProducts(data);

      } catch (error) {
        console.error(error);

        setError("Unable to load products");

      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);


  // ==========================================
  // FILTER + SORT
  // ==========================================

  useEffect(() => {

    let result = [...products];


    // ========================================
    // SEARCH FILTER
    // ========================================

    if (searchQuery) {

      result = result.filter((product) => {

        const name =
          product.name?.toLowerCase() || "";

        const productCategory =
          product.category?.toLowerCase() || "";

        const description =
          product.description?.toLowerCase() || "";

        return (
          name.includes(searchQuery) ||
          productCategory.includes(searchQuery) ||
          description.includes(searchQuery)
        );

      });
    }


    // ========================================
    // CATEGORY FILTER
    // ========================================

    if (category !== "All") {

      result = result.filter(
        (product) =>
          product.category?.toLowerCase() ===
          category.toLowerCase()
      );

    }


    // ========================================
    // SORTING
    // ========================================

    if (sortBy === "price-low") {

      result.sort(
        (a, b) =>
          Number(a.price || 0) -
          Number(b.price || 0)
      );

    }

    if (sortBy === "price-high") {

      result.sort(
        (a, b) =>
          Number(b.price || 0) -
          Number(a.price || 0)
      );

    }

    if (sortBy === "rating") {

      result.sort(
        (a, b) =>
          Number(b.rating || 0) -
          Number(a.rating || 0)
      );

    }

    if (sortBy === "newest") {

      result.reverse();

    }


    setFilteredProducts(result);

  }, [
    products,
    searchQuery,
    category,
    sortBy,
  ]);


  // ==========================================
  // CLEAR FILTERS
  // ==========================================

  const clearFilters = () => {

    setCategory("All");

    setSortBy("default");

  };


  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center">

        <p className="text-gray-500 dark:text-gray-400">
          Loading products...
        </p>

      </div>
    );
  }


  // ==========================================
  // ERROR
  // ==========================================

  if (error) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-950 flex items-center justify-center">

        <p className="text-red-500">
          {error}
        </p>

      </div>
    );
  }


  return (
    <section className="py-16 bg-white dark:bg-gray-950 min-h-screen transition-colors duration-300">

      <div className="max-w-7xl mx-auto px-6">


        {/* =====================================
            HEADER
        ===================================== */}

        <div className="mb-10">

          <p className="text-sm uppercase tracking-widest text-gray-400">
            Shop
          </p>

          <h1 className="text-4xl font-bold mt-2 text-gray-900 dark:text-white">

            {searchQuery
              ? "Search Results"
              : "All Products"}

          </h1>

          <p className="text-gray-500 dark:text-gray-400 mt-3">

            {searchQuery ? (
              <>
                Showing results for{" "}
                <span className="font-semibold text-gray-900 dark:text-white">
                  "{searchQuery}"
                </span>
              </>
            ) : (
              "Discover our latest collection."
            )}

          </p>

        </div>


        {/* =====================================
            FILTER BAR
        ===================================== */}

        <div className="bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-5 mb-10">

          <div className="flex flex-col md:flex-row md:items-center gap-4">


            {/* CATEGORY */}

            <div className="flex-1">

              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Category
              </label>

              <select
                value={category}
                onChange={(e) =>
                  setCategory(e.target.value)
                }
                className="w-full bg-white dark:bg-gray-950 border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3 outline-none text-gray-900 dark:text-white"
              >

                <option value="All">
                  All Categories
                </option>

                <option value="Women">
                  Women
                </option>

                <option value="Men">
                  Men
                </option>

                <option value="Shoes">
                  Shoes
                </option>

                <option value="Accessories">
                  Accessories
                </option>

              </select>

            </div>


            {/* SORT */}

            <div className="flex-1">

              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Sort By
              </label>

              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value)
                }
                className="w-full bg-white dark:bg-gray-950 border border-gray-300 dark:border-gray-700 rounded-xl px-4 py-3 outline-none text-gray-900 dark:text-white"
              >

                <option value="default">
                  Default
                </option>

                <option value="newest">
                  Newest
                </option>

                <option value="price-low">
                  Price: Low to High
                </option>

                <option value="price-high">
                  Price: High to Low
                </option>

                <option value="rating">
                  Highest Rated
                </option>

              </select>

            </div>


            {/* CLEAR */}

            <div className="md:pt-7">

              <button
                onClick={clearFilters}
                className="w-full md:w-auto px-6 py-3 border border-gray-300 dark:border-gray-700 rounded-xl hover:bg-white dark:hover:bg-gray-800 text-gray-900 dark:text-white transition"
              >
                Clear Filters
              </button>

            </div>

          </div>

        </div>


        {/* =====================================
            RESULTS COUNT
        ===================================== */}

        <div className="flex items-center justify-between mb-8">

          <p className="text-sm text-gray-500 dark:text-gray-400">

            {filteredProducts.length}{" "}

            {filteredProducts.length === 1
              ? "product"
              : "products"}{" "}
            found

          </p>

        </div>


        {/* =====================================
            PRODUCTS
        ===================================== */}

        {filteredProducts.length === 0 ? (

          <div className="text-center py-20">

            <div className="text-5xl mb-5">
              🔍
            </div>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              No products found
            </h2>

            <p className="text-gray-500 dark:text-gray-400 mt-3">
              Try another search or change your filters.
            </p>

            <button
              onClick={clearFilters}
              className="mt-6 bg-black dark:bg-white text-white dark:text-black px-6 py-3 rounded-xl"
            >
              Clear Filters
            </button>

          </div>

        ) : (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">

            {filteredProducts.map((product) => (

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

export default Shop;