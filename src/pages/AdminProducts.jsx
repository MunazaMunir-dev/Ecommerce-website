
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminProducts() {
  const navigate = useNavigate();

  // ======================================================
  // STATE
  // ======================================================

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [stockFilter, setStockFilter] = useState("All");

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("adminDarkMode") === "true";
  });

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: "",
    stock: "",
    rating: "",
    featured: false,
  });

  // ======================================================
  // DARK MODE
  // ======================================================

  useEffect(() => {
    localStorage.setItem("adminDarkMode", darkMode);
  }, [darkMode]);

  // ======================================================
  // FETCH PRODUCTS
  // ======================================================

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");
      const savedUser = localStorage.getItem("user");

      if (!token || !savedUser) {
        navigate("/login");
        return;
      }

      const user = JSON.parse(savedUser);

      if (user.role !== "admin") {
        navigate("/");
        return;
      }

      const response = await fetch(
        "http://https://ecommerce-website-seven-ashen.vercel.app/api/admin/products",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to fetch products"
        );
      }

      setProducts(data);
    } catch (error) {
      console.error("Products error:", error);

      setError(
        error.message || "Failed to load products"
      );
    } finally {
      setLoading(false);
    }
  };

  // ======================================================
  // FORM
  // ======================================================

  const handleChange = (e) => {
    const {
      name,
      value,
      type,
      checked,
    } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      price: "",
      category: "",
      image: "",
      stock: "",
      rating: "",
      featured: false,
    });

    setEditingId(null);
  };

  const openAddForm = () => {
    resetForm();
    setShowForm(true);
  };

  const openEditForm = (product) => {
    setFormData({
      name: product.name || "",
      description: product.description || "",
      price: product.price ?? "",
      category: product.category || "",
      image: product.image || "",
      stock: product.stock ?? "",
      rating: product.rating ?? "",
      featured: product.featured || false,
    });

    setEditingId(product._id);
    setShowForm(true);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const closeForm = () => {
    resetForm();
    setShowForm(false);
  };

  // ======================================================
  // SUBMIT PRODUCT
  // ======================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      const token = localStorage.getItem("token");

      const productData = {
        name: formData.name.trim(),
        description: formData.description.trim(),
        price: Number(formData.price),
        category: formData.category.trim(),
        image: formData.image.trim(),
        stock: Number(formData.stock || 0),
        rating: Number(formData.rating || 0),
        featured: formData.featured,
      };

      const url = editingId
        ? `http://https://ecommerce-website-seven-ashen.vercel.app/api/admin/products/${editingId}`
        : "http://https://ecommerce-website-seven-ashen.vercel.app/api/admin/products";

      const response = await fetch(url, {
        method: editingId ? "PUT" : "POST",

        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify(productData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to save product"
        );
      }

      closeForm();
      await fetchProducts();

    } catch (error) {
      console.error("Save product error:", error);

      setError(
        error.message || "Failed to save product"
      );
    } finally {
      setSaving(false);
    }
  };

  // ======================================================
  // DELETE PRODUCT
  // ======================================================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://https://ecommerce-website-seven-ashen.vercel.app/api/admin/products/${id}`,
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
          data.message || "Failed to delete product"
        );
      }

      setProducts((previous) =>
        previous.filter(
          (product) => product._id !== id
        )
      );

    } catch (error) {
      console.error(
        "Delete product error:",
        error
      );

      setError(
        error.message ||
          "Failed to delete product"
      );
    }
  };

  // ======================================================
  // CATEGORIES
  // ======================================================

  const categories = useMemo(() => {
    const uniqueCategories = [
      ...new Set(
        products
          .map((product) => product.category)
          .filter(Boolean)
      ),
    ];

    return ["All", ...uniqueCategories];
  }, [products]);

  // ======================================================
  // FILTER PRODUCTS
  // ======================================================

  const filteredProducts = useMemo(() => {
    const searchText = search
      .toLowerCase()
      .trim();

    return products.filter((product) => {
      const matchesSearch =
        product.name
          ?.toLowerCase()
          .includes(searchText) ||
        product.category
          ?.toLowerCase()
          .includes(searchText);

      const matchesCategory =
        categoryFilter === "All" ||
        product.category === categoryFilter;

      const stock = Number(product.stock || 0);

      let matchesStock = true;

      if (stockFilter === "In Stock") {
        matchesStock = stock > 5;
      }

      if (stockFilter === "Low Stock") {
        matchesStock = stock > 0 && stock <= 5;
      }

      if (stockFilter === "Out of Stock") {
        matchesStock = stock === 0;
      }

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStock
      );
    });
  }, [
    products,
    search,
    categoryFilter,
    stockFilter,
  ]);

  // ======================================================
  // STATS
  // ======================================================

  const totalProducts = products.length;

  const featuredProducts = products.filter(
    (product) => product.featured
  ).length;

  const lowStockProducts = products.filter(
    (product) =>
      Number(product.stock || 0) > 0 &&
      Number(product.stock || 0) <= 5
  ).length;

  const outOfStockProducts = products.filter(
    (product) =>
      Number(product.stock || 0) === 0
  ).length;

  // ======================================================
  // THEME
  // ======================================================

  const pageBg = darkMode
    ? "bg-[#09090b] text-white"
    : "bg-[#f6f7f9] text-gray-900";

  const cardBg = darkMode
    ? "bg-[#111113] border-gray-800"
    : "bg-white border-gray-200";

  const mutedText = darkMode
    ? "text-gray-400"
    : "text-gray-500";

  const inputClass = darkMode
    ? "bg-[#09090b] border-gray-700 text-white placeholder-gray-500 focus:border-white"
    : "bg-white border-gray-200 text-gray-900 placeholder-gray-400 focus:border-black";

  // ======================================================
  // LOADING
  // ======================================================

  if (loading) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${pageBg}`}
      >
        <div className="text-center">
          <div
            className={`w-12 h-12 border-4 rounded-full animate-spin mx-auto ${
              darkMode
                ? "border-gray-700 border-t-white"
                : "border-gray-200 border-t-black"
            }`}
          />

          <p className={`mt-5 ${mutedText}`}>
            Loading products...
          </p>
        </div>
      </div>
    );
  }

  // ======================================================
  // MAIN
  // ======================================================

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${pageBg}`}
    >
      {/* ==================================================
          HEADER
      ================================================== */}

      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-xl ${
          darkMode
            ? "bg-[#09090b]/90 border-gray-800"
            : "bg-white/90 border-gray-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 py-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">

            <div>
              <button
                onClick={() =>
                  navigate("/admin")
                }
                className={`text-sm mb-2 transition ${mutedText} ${
                  darkMode
                    ? "hover:text-white"
                    : "hover:text-black"
                }`}
              >
                ← Dashboard
              </button>

              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-black text-white dark:bg-white dark:text-black flex items-center justify-center text-xl">
                  📦
                </div>

                <div>
                  <h1 className="text-2xl font-bold">
                    Products
                  </h1>

                  <p
                    className={`text-sm ${mutedText}`}
                  >
                    Manage your store inventory
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">

              <button
                onClick={() =>
                  setDarkMode(!darkMode)
                }
                className={`px-4 py-2.5 rounded-xl border text-sm font-medium transition ${
                  darkMode
                    ? "border-gray-700 hover:bg-gray-800"
                    : "border-gray-200 hover:bg-gray-100"
                }`}
              >
                {darkMode
                  ? "☀️ Light"
                  : "🌙 Dark"}
              </button>

              <button
                onClick={openAddForm}
                className="bg-black text-white dark:bg-white dark:text-black px-5 py-2.5 rounded-xl font-semibold hover:opacity-80 transition shadow-sm"
              >
                + Add Product
              </button>

            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-5 sm:px-6 py-8">

        {/* ==================================================
            ERROR
        ================================================== */}

        {error && (
          <div
            className={`mb-6 rounded-2xl border px-5 py-4 flex items-center justify-between ${
              darkMode
                ? "bg-red-950/30 border-red-900 text-red-400"
                : "bg-red-50 border-red-200 text-red-600"
            }`}
          >
            <div className="flex gap-3 items-center">
              <span>⚠️</span>
              <span>{error}</span>
            </div>

            <button
              onClick={() => setError("")}
              className="text-lg"
            >
              ×
            </button>
          </div>
        )}

        {/* ==================================================
            PAGE INTRO
        ================================================== */}

        <div className="mb-8">
          <p
            className={`text-sm font-medium uppercase tracking-widest ${mutedText}`}
          >
            Inventory
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold mt-2">
            Product Management
          </h2>

          <p
            className={`mt-2 max-w-2xl ${mutedText}`}
          >
            Add new products, manage inventory,
            update prices and keep your store
            organized.
          </p>
        </div>

        {/* ==================================================
            STATS
        ================================================== */}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">

          {/* TOTAL */}

          <div
            className={`border rounded-2xl p-5 ${cardBg}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p
                  className={`text-sm ${mutedText}`}
                >
                  Total Products
                </p>

                <h3 className="text-3xl font-bold mt-2">
                  {totalProducts}
                </h3>
              </div>

              <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center text-xl">
                📦
              </div>
            </div>
          </div>

          {/* FEATURED */}

          <div
            className={`border rounded-2xl p-5 ${cardBg}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p
                  className={`text-sm ${mutedText}`}
                >
                  Featured
                </p>

                <h3 className="text-3xl font-bold mt-2">
                  {featuredProducts}
                </h3>
              </div>

              <div className="w-11 h-11 rounded-xl bg-yellow-50 flex items-center justify-center text-xl">
                ⭐
              </div>
            </div>
          </div>

          {/* LOW STOCK */}

          <div
            className={`border rounded-2xl p-5 ${cardBg}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p
                  className={`text-sm ${mutedText}`}
                >
                  Low Stock
                </p>

                <h3 className="text-3xl font-bold mt-2">
                  {lowStockProducts}
                </h3>
              </div>

              <div className="w-11 h-11 rounded-xl bg-orange-50 flex items-center justify-center text-xl">
                ⚠️
              </div>
            </div>
          </div>

          {/* OUT OF STOCK */}

          <div
            className={`border rounded-2xl p-5 ${cardBg}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p
                  className={`text-sm ${mutedText}`}
                >
                  Out of Stock
                </p>

                <h3 className="text-3xl font-bold mt-2">
                  {outOfStockProducts}
                </h3>
              </div>

              <div className="w-11 h-11 rounded-xl bg-red-50 flex items-center justify-center text-xl">
                🚫
              </div>
            </div>
          </div>

        </div>

        {/* ==================================================
            FORM
        ================================================== */}

        {showForm && (
          <div
            className={`border rounded-3xl p-6 sm:p-8 mb-8 shadow-sm ${cardBg}`}
          >
            <div className="flex items-start justify-between mb-7">

              <div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-black text-white dark:bg-white dark:text-black flex items-center justify-center">
                    {editingId ? "✏️" : "+"}
                  </div>

                  <div>
                    <h2 className="text-2xl font-bold">
                      {editingId
                        ? "Edit Product"
                        : "Add New Product"}
                    </h2>

                    <p
                      className={`text-sm mt-1 ${mutedText}`}
                    >
                      Enter the product information
                      below.
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={closeForm}
                className={`w-9 h-9 rounded-full flex items-center justify-center transition ${
                  darkMode
                    ? "hover:bg-gray-800"
                    : "hover:bg-gray-100"
                }`}
              >
                ✕
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >

              {/* NAME */}

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Product Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="e.g. Classic Oversized T-Shirt"
                  required
                  className={`w-full border rounded-xl px-4 py-3 outline-none transition ${inputClass}`}
                />
              </div>

              {/* CATEGORY */}

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Category
                </label>

                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="e.g. Men"
                  required
                  className={`w-full border rounded-xl px-4 py-3 outline-none transition ${inputClass}`}
                />
              </div>

              {/* PRICE */}

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Price
                </label>

                <div className="relative">
                  <span
                    className={`absolute left-4 top-1/2 -translate-y-1/2 text-sm ${mutedText}`}
                  >
                    PKR
                  </span>

                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="0"
                    min="0"
                    required
                    className={`w-full border rounded-xl pl-14 pr-4 py-3 outline-none transition ${inputClass}`}
                  />
                </div>
              </div>

              {/* STOCK */}

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Stock Quantity
                </label>

                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  placeholder="0"
                  min="0"
                  className={`w-full border rounded-xl px-4 py-3 outline-none transition ${inputClass}`}
                />
              </div>

              {/* RATING */}

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Rating
                </label>

                <input
                  type="number"
                  name="rating"
                  value={formData.rating}
                  onChange={handleChange}
                  placeholder="0 - 5"
                  min="0"
                  max="5"
                  step="0.1"
                  className={`w-full border rounded-xl px-4 py-3 outline-none transition ${inputClass}`}
                />
              </div>

              {/* IMAGE */}

              <div>
                <label className="block text-sm font-semibold mb-2">
                  Image URL
                </label>

                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  placeholder="https://example.com/image.jpg"
                  required
                  className={`w-full border rounded-xl px-4 py-3 outline-none transition ${inputClass}`}
                />
              </div>

              {/* IMAGE PREVIEW */}

              {formData.image && (
                <div className="md:col-span-2">
                  <p
                    className={`text-sm font-semibold mb-2`}
                  >
                    Image Preview
                  </p>

                  <div
                    className={`w-full h-48 rounded-2xl overflow-hidden border ${
                      darkMode
                        ? "bg-gray-950 border-gray-800"
                        : "bg-gray-50 border-gray-200"
                    }`}
                  >
                    <img
                      src={formData.image}
                      alt="Preview"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display =
                          "none";
                      }}
                    />
                  </div>
                </div>
              )}

              {/* DESCRIPTION */}

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold mb-2">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Write a clear description of your product..."
                  rows="5"
                  required
                  className={`w-full border rounded-xl px-4 py-3 outline-none resize-none transition ${inputClass}`}
                />
              </div>

              {/* FEATURED */}

              <div className="md:col-span-2">
                <label
                  className={`flex items-center gap-4 border rounded-xl p-4 cursor-pointer transition ${
                    darkMode
                      ? "border-gray-800 hover:bg-gray-900"
                      : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <input
                    type="checkbox"
                    name="featured"
                    checked={formData.featured}
                    onChange={handleChange}
                    className="w-5 h-5 accent-black"
                  />

                  <div>
                    <p className="font-semibold">
                      Featured Product
                    </p>

                    <p
                      className={`text-sm mt-1 ${mutedText}`}
                    >
                      Show this product in your
                      featured collection.
                    </p>
                  </div>
                </label>
              </div>

              {/* BUTTONS */}

              <div className="md:col-span-2 flex flex-col sm:flex-row gap-3 pt-2">

                <button
                  type="submit"
                  disabled={saving}
                  className="px-7 py-3.5 rounded-xl bg-black text-white dark:bg-white dark:text-black font-semibold hover:opacity-80 transition disabled:opacity-50"
                >
                  {saving
                    ? "Saving..."
                    : editingId
                    ? "Update Product"
                    : "Create Product"}
                </button>

                <button
                  type="button"
                  onClick={closeForm}
                  className={`px-7 py-3.5 rounded-xl border font-semibold transition ${
                    darkMode
                      ? "border-gray-700 hover:bg-gray-800"
                      : "border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  Cancel
                </button>

              </div>
            </form>
          </div>
        )}

        {/* ==================================================
            FILTER BAR
        ================================================== */}

        <div
          className={`border rounded-2xl p-4 sm:p-5 mb-6 ${cardBg}`}
        >
          <div className="flex flex-col lg:flex-row gap-4">

            {/* SEARCH */}

            <div className="relative flex-1">
              <span
                className={`absolute left-4 top-1/2 -translate-y-1/2 ${mutedText}`}
              >
                🔎
              </span>

              <input
                type="text"
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                placeholder="Search by product name or category..."
                className={`w-full border rounded-xl pl-11 pr-4 py-3 outline-none ${inputClass}`}
              />
            </div>

            {/* CATEGORY */}

            <select
              value={categoryFilter}
              onChange={(e) =>
                setCategoryFilter(e.target.value)
              }
              className={`border rounded-xl px-4 py-3 outline-none lg:w-52 ${inputClass}`}
            >
              {categories.map((category) => (
                <option
                  key={category}
                  value={category}
                >
                  {category === "All"
                    ? "All Categories"
                    : category}
                </option>
              ))}
            </select>

            {/* STOCK */}

            <select
              value={stockFilter}
              onChange={(e) =>
                setStockFilter(e.target.value)
              }
              className={`border rounded-xl px-4 py-3 outline-none lg:w-48 ${inputClass}`}
            >
              <option value="All">
                All Stock
              </option>

              <option value="In Stock">
                In Stock
              </option>

              <option value="Low Stock">
                Low Stock
              </option>

              <option value="Out of Stock">
                Out of Stock
              </option>
            </select>

          </div>

          {/* RESULTS */}

          <div className="flex items-center justify-between mt-4">

            <p
              className={`text-sm ${mutedText}`}
            >
              Showing{" "}
              <span className="font-semibold">
                {filteredProducts.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold">
                {products.length}
              </span>{" "}
              products
            </p>

            {(search ||
              categoryFilter !== "All" ||
              stockFilter !== "All") && (
              <button
                onClick={() => {
                  setSearch("");
                  setCategoryFilter("All");
                  setStockFilter("All");
                }}
                className="text-sm font-medium hover:underline"
              >
                Clear Filters
              </button>
            )}

          </div>
        </div>

        {/* ==================================================
            EMPTY
        ================================================== */}

        {filteredProducts.length === 0 ? (
          <div
            className={`border rounded-3xl p-16 text-center ${cardBg}`}
          >
            <div className="text-6xl mb-5">
              📦
            </div>

            <h2 className="text-2xl font-bold">
              No products found
            </h2>

            <p
              className={`mt-2 ${mutedText}`}
            >
              Try changing your filters or
              add a new product.
            </p>

            <button
              onClick={openAddForm}
              className="mt-6 bg-black text-white dark:bg-white dark:text-black px-6 py-3 rounded-xl font-semibold"
            >
              + Add Product
            </button>
          </div>
        ) : (
          /* ==================================================
             PRODUCT GRID
          ================================================== */

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {filteredProducts.map(
              (product) => {
                const stock = Number(
                  product.stock || 0
                );

                const stockStatus =
                  stock === 0
                    ? "out"
                    : stock <= 5
                    ? "low"
                    : "good";

                return (
                  <div
                    key={product._id}
                    className={`group border rounded-3xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${cardBg}`}
                  >

                    {/* IMAGE */}

                    <div
                      className={`relative h-60 overflow-hidden ${
                        darkMode
                          ? "bg-gray-900"
                          : "bg-gray-100"
                      }`}
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      />

                      {/* FEATURED */}

                      {product.featured && (
                        <span className="absolute top-4 left-4 bg-black text-white dark:bg-white dark:text-black text-xs font-semibold px-3 py-1.5 rounded-full">
                          ⭐ Featured
                        </span>
                      )}

                      {/* STOCK */}

                      <span
                        className={`absolute top-4 right-4 text-xs font-semibold px-3 py-1.5 rounded-full ${
                          stockStatus === "good"
                            ? "bg-green-100 text-green-700"
                            : stockStatus === "low"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {stockStatus === "good"
                          ? "In Stock"
                          : stockStatus === "low"
                          ? "Low Stock"
                          : "Out of Stock"}
                      </span>
                    </div>

                    {/* CONTENT */}

                    <div className="p-5">

                      <p
                        className={`text-xs uppercase tracking-widest font-medium ${mutedText}`}
                      >
                        {product.category}
                      </p>

                      <h3 className="font-bold text-lg mt-2 line-clamp-1">
                        {product.name}
                      </h3>

                      <p
                        className={`text-sm mt-2 leading-6 line-clamp-2 ${mutedText}`}
                      >
                        {product.description}
                      </p>

                      {/* PRICE */}

                      <div className="flex items-center justify-between mt-5">

                        <div>
                          <p
                            className={`text-xs ${mutedText}`}
                          >
                            Price
                          </p>

                          <p className="text-xl font-bold mt-0.5">
                            PKR{" "}
                            {Number(
                              product.price
                            ).toLocaleString()}
                          </p>
                        </div>

                        <div className="text-right">
                          <p
                            className={`text-xs ${mutedText}`}
                          >
                            Rating
                          </p>

                          <p className="font-semibold mt-0.5">
                            ⭐{" "}
                            {product.rating || 0}
                          </p>
                        </div>

                      </div>

                      {/* STOCK INFO */}

                      <div
                        className={`mt-4 rounded-xl px-3 py-2.5 text-sm ${
                          stockStatus === "good"
                            ? darkMode
                              ? "bg-green-950/30 text-green-400"
                              : "bg-green-50 text-green-700"
                            : stockStatus === "low"
                            ? darkMode
                              ? "bg-yellow-950/30 text-yellow-400"
                              : "bg-yellow-50 text-yellow-700"
                            : darkMode
                            ? "bg-red-950/30 text-red-400"
                            : "bg-red-50 text-red-700"
                        }`}
                      >
                        {stock === 0
                          ? "⚠️ Product unavailable"
                          : stock <= 5
                          ? `⚠️ Only ${stock} item${
                              stock === 1
                                ? ""
                                : "s"
                            } left`
                          : `✓ ${stock} items available`}
                      </div>

                      {/* ACTIONS */}

                      <div className="grid grid-cols-2 gap-2 mt-4">

                        <button
                          onClick={() =>
                            openEditForm(product)
                          }
                          className={`py-2.5 rounded-xl border text-sm font-semibold transition ${
                            darkMode
                              ? "border-gray-700 hover:bg-gray-800"
                              : "border-gray-200 hover:bg-gray-50"
                          }`}
                        >
                          ✏️ Edit
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(
                              product._id
                            )
                          }
                          className="py-2.5 rounded-xl bg-red-50 text-red-600 text-sm font-semibold hover:bg-red-100 transition"
                        >
                          🗑️ Delete
                        </button>

                      </div>

                    </div>
                  </div>
                );
              }
            )}

          </div>
        )}

        {/* ==================================================
            FOOTER
        ================================================== */}

        <div className="text-center py-10">
          <p
            className={`text-sm ${mutedText}`}
          >
            ShopEase Admin • Product Management
          </p>
        </div>

      </main>
    </div>
  );
}

export default AdminProducts;
