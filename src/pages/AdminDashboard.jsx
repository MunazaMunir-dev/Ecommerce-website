
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

function AdminDashboard() {
  const navigate = useNavigate();

  // =====================================================
  // CONFIG
  // =====================================================

  const API_URL = "http://https://ecommerce-website-seven-ashen.vercel.app";

  // =====================================================
  // AUTH
  // =====================================================

  const [adminName, setAdminName] = useState("Admin");

  // =====================================================
  // DARK MODE
  // =====================================================

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("adminDarkMode") === "true";
  });

  // =====================================================
  // SIDEBAR
  // =====================================================

  const [sidebarOpen, setSidebarOpen] = useState(false);

  // =====================================================
  // DATA
  // =====================================================

  const [stats, setStats] = useState({
    totalUsers: 0,
    totalProducts: 0,
    totalOrders: 0,
    totalStock: 0,
    totalSales: 0,
    totalRevenue: 0,
    lowStockProducts: 0,
    outOfStockProducts: 0,
  });

  const [monthlySales, setMonthlySales] = useState([]);

  // =====================================================
  // STATES
  // =====================================================

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // =====================================================
  // SAVE DARK MODE
  // =====================================================

  useEffect(() => {
    localStorage.setItem(
      "adminDarkMode",
      String(darkMode)
    );
  }, [darkMode]);

  // =====================================================
  // GET ADMIN
  // =====================================================

  useEffect(() => {
    try {
      const savedUser =
        localStorage.getItem("user");

      if (savedUser) {
        const user = JSON.parse(savedUser);

        setAdminName(
          user?.name ||
            user?.username ||
            "Admin"
        );
      }
    } catch (error) {
      console.error(
        "Admin user error:",
        error
      );
    }
  }, []);

  // =====================================================
  // FETCH DASHBOARD
  // =====================================================

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      if (loading) {
        setLoading(true);
      } else {
        setRefreshing(true);
      }

      setError("");

      const token =
        localStorage.getItem("token");

      const savedUser =
        localStorage.getItem("user");

      if (!token || !savedUser) {
        navigate("/login");
        return;
      }

      let user;

      try {
        user = JSON.parse(savedUser);
      } catch {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login");
        return;
      }

      if (user?.role !== "admin") {
        navigate("/");
        return;
      }

      const response = await fetch(
        `${API_URL}/api/admin/dashboard`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      let data = {};

      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (!response.ok) {
        throw new Error(
          data?.message ||
            data?.error ||
            `Failed to load dashboard (${response.status})`
        );
      }

      setStats({
        totalUsers:
          Number(
            data?.stats?.totalUsers
          ) || 0,

        totalProducts:
          Number(
            data?.stats?.totalProducts
          ) || 0,

        totalOrders:
          Number(
            data?.stats?.totalOrders
          ) || 0,

        totalStock:
          Number(
            data?.stats?.totalStock
          ) || 0,

        totalSales:
          Number(
            data?.stats?.totalSales
          ) || 0,

        totalRevenue:
          Number(
            data?.stats?.totalRevenue
          ) || 0,

        lowStockProducts:
          Number(
            data?.stats?.lowStockProducts
          ) || 0,

        outOfStockProducts:
          Number(
            data?.stats?.outOfStockProducts
          ) || 0,
      });

      setMonthlySales(
        Array.isArray(data?.monthlySales)
          ? data.monthlySales
          : []
      );
    } catch (error) {
      console.error(
        "Dashboard Error:",
        error
      );

      if (
        error.message?.includes(
          "Failed to fetch"
        )
      ) {
        setError(
          "Backend server is not running. Please start your server on port 5000."
        );
      } else {
        setError(
          error.message ||
            "Failed to load dashboard"
        );
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // =====================================================
  // NAVIGATION
  // =====================================================

  const goTo = (path) => {
    setSidebarOpen(false);
    navigate(path);
  };

  // =====================================================
  // INVENTORY HEALTH
  // =====================================================

  const inventoryHealth = useMemo(() => {
    if (stats.totalProducts === 0) {
      return {
        label: "No Products",
        percentage: 0,
      };
    }

    const healthyProducts =
      Math.max(
        0,
        stats.totalProducts -
          stats.lowStockProducts -
          stats.outOfStockProducts
      );

    const percentage = Math.round(
      (healthyProducts /
        stats.totalProducts) *
        100
    );

    return {
      label:
        percentage >= 80
          ? "Good"
          : percentage >= 50
          ? "Attention"
          : "Critical",

      percentage,
    };
  }, [
    stats.totalProducts,
    stats.lowStockProducts,
    stats.outOfStockProducts,
  ]);

  // =====================================================
  // COMMON CLASSES
  // =====================================================

  const pageBg = darkMode
    ? "bg-[#090909] text-white"
    : "bg-[#f6f7f9] text-gray-900";

  const cardBg = darkMode
    ? "bg-[#111111] border-gray-800"
    : "bg-white border-gray-200";

  const mutedText = darkMode
    ? "text-gray-400"
    : "text-gray-500";

  const borderColor = darkMode
    ? "border-gray-800"
    : "border-gray-200";

  const inputBg = darkMode
    ? "bg-[#0b0b0b] border-gray-700 text-white"
    : "bg-white border-gray-200 text-gray-900";

  // =====================================================
  // STAT CARDS
  // =====================================================

  const statCards = [
    {
      title: "Total Customers",
      value:
        stats.totalUsers.toLocaleString(),
      subtitle: "Registered customers",
      icon: "👥",
      iconBg: darkMode
        ? "bg-blue-950/40"
        : "bg-blue-50",
    },
    {
      title: "Total Products",
      value:
        stats.totalProducts.toLocaleString(),
      subtitle: "Products in store",
      icon: "📦",
      iconBg: darkMode
        ? "bg-purple-950/40"
        : "bg-purple-50",
    },
    {
      title: "Total Orders",
      value:
        stats.totalOrders.toLocaleString(),
      subtitle: "Orders received",
      icon: "🛒",
      iconBg: darkMode
        ? "bg-orange-950/40"
        : "bg-orange-50",
    },
    {
      title: "Total Revenue",
      value: `PKR ${Number(
        stats.totalRevenue
      ).toLocaleString()}`,
      subtitle: "Store revenue",
      icon: "💰",
      iconBg: darkMode
        ? "bg-green-950/40"
        : "bg-green-50",
    },
  ];

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${pageBg}`}
      >
        <div className="text-center">
          <div
            className={`w-12 h-12 border-4 rounded-full animate-spin mx-auto ${
              darkMode
                ? "border-gray-800 border-t-white"
                : "border-gray-200 border-t-black"
            }`}
          />

          <p
            className={`mt-5 text-sm ${mutedText}`}
          >
            Loading dashboard...
          </p>
        </div>
      </div>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center px-6 ${pageBg}`}
      >
        <div
          className={`max-w-md w-full rounded-3xl border p-8 text-center shadow-sm ${cardBg}`}
        >
          <div className="w-16 h-16 rounded-2xl bg-red-50 flex items-center justify-center text-3xl mx-auto">
            ⚠️
          </div>

          <h2 className="text-2xl font-bold mt-5">
            Something went wrong
          </h2>

          <p
            className={`mt-3 text-sm leading-6 ${mutedText}`}
          >
            {error}
          </p>

          <button
            onClick={fetchDashboard}
            className={`mt-7 px-6 py-3 rounded-xl font-medium transition ${
              darkMode
                ? "bg-white text-black hover:bg-gray-200"
                : "bg-black text-white hover:bg-gray-800"
            }`}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // =====================================================
  // MAIN
  // =====================================================

  return (
    <div
      className={`min-h-screen ${pageBg}`}
    >
      {/* MOBILE OVERLAY */}

      {sidebarOpen && (
        <div
          onClick={() =>
            setSidebarOpen(false)
          }
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
        />
      )}

      {/* =================================================
          SIDEBAR
      ================================================= */}

      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-72 border-r transform transition-transform duration-300 ${
          darkMode
            ? "bg-[#0d0d0d] border-gray-800"
            : "bg-white border-gray-200"
        } ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* LOGO */}

        <div
          className={`h-20 px-6 flex items-center justify-between border-b ${borderColor}`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                darkMode
                  ? "bg-white text-black"
                  : "bg-black text-white"
              }`}
            >
              S
            </div>

            <div>
              <h1 className="font-bold text-lg">
                ShopEase
              </h1>

              <p
                className={`text-xs ${mutedText}`}
              >
                Admin Panel
              </p>
            </div>
          </div>

          <button
            onClick={() =>
              setSidebarOpen(false)
            }
            className="lg:hidden text-gray-500 hover:text-gray-900 dark:hover:text-white"
          >
            ✕
          </button>
        </div>

        {/* NAVIGATION */}

        <nav className="px-4 py-6 overflow-y-auto h-[calc(100vh-160px)]">
          <p className="px-3 text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
            Main Menu
          </p>

          <div className="space-y-1">
            <button
              onClick={() =>
                goTo("/admin")
              }
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium ${
                darkMode
                  ? "bg-white text-black"
                  : "bg-black text-white"
              }`}
            >
              <span>📊</span>
              Dashboard
            </button>

            <button
              onClick={() =>
                goTo("/admin/products")
              }
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                darkMode
                  ? "text-gray-300 hover:bg-gray-800"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <span>📦</span>
              Products
            </button>

            <button
              onClick={() =>
                goTo("/admin/orders")
              }
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                darkMode
                  ? "text-gray-300 hover:bg-gray-800"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <span>🛒</span>
              Orders
            </button>

            <button
              onClick={() =>
                goTo("/admin/users")
              }
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                darkMode
                  ? "text-gray-300 hover:bg-gray-800"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              <span>👥</span>
              Users
            </button>
          </div>

          <p className="px-3 text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3 mt-8">
            Store
          </p>

          <div className="space-y-1">
            {[
              [
                "/admin/categories",
                "🗂️",
                "Categories",
              ],
              [
                "/admin/coupons",
                "🎟️",
                "Coupons",
              ],
              [
                "/admin/reviews",
                "⭐",
                "Reviews",
              ],
              [
                "/admin/notifications",
                "🔔",
                "Notifications",
              ],
            ].map(
              ([path, icon, label]) => (
                <button
                  key={path}
                  onClick={() =>
                    goTo(path)
                  }
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                    darkMode
                      ? "text-gray-300 hover:bg-gray-800"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <span>{icon}</span>
                  {label}
                </button>
              )
            )}
          </div>
        </nav>

        {/* ADMIN PROFILE */}

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div
            className={`rounded-2xl p-4 ${
              darkMode
                ? "bg-gray-900"
                : "bg-gray-50"
            }`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                  darkMode
                    ? "bg-white text-black"
                    : "bg-black text-white"
                }`}
              >
                {adminName
                  .charAt(0)
                  .toUpperCase()}
              </div>

              <div className="min-w-0">
                <p className="font-semibold truncate">
                  {adminName}
                </p>

                <p
                  className={`text-xs ${mutedText}`}
                >
                  Administrator
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* =================================================
          MAIN AREA
      ================================================= */}

      <div className="lg:ml-72 min-h-screen">
        {/* TOP BAR */}

        <header
          className={`sticky top-0 z-30 h-20 border-b backdrop-blur-xl ${
            darkMode
              ? "bg-[#090909]/90 border-gray-800"
              : "bg-white/90 border-gray-200"
          }`}
        >
          <div className="h-full px-5 sm:px-8 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() =>
                  setSidebarOpen(true)
                }
                className={`lg:hidden w-10 h-10 rounded-xl border flex items-center justify-center ${borderColor}`}
              >
                ☰
              </button>

              <div>
                <p
                  className={`text-xs sm:text-sm ${mutedText}`}
                >
                  Overview
                </p>

                <h1 className="font-bold text-lg sm:text-xl">
                  Dashboard
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                onClick={() =>
                  navigate("/")
                }
                className={`hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm transition ${
                  darkMode
                    ? "border-gray-700 hover:bg-gray-800"
                    : "border-gray-200 hover:bg-gray-100"
                }`}
              >
                🌐
                View Store
              </button>

              <button
                onClick={() =>
                  setDarkMode(
                    (previous) =>
                      !previous
                  )
                }
                className={`w-10 h-10 rounded-xl border flex items-center justify-center transition ${
                  darkMode
                    ? "border-gray-700 hover:bg-gray-800"
                    : "border-gray-200 hover:bg-gray-100"
                }`}
                aria-label="Toggle dark mode"
              >
                {darkMode
                  ? "☀️"
                  : "🌙"}
              </button>

              <div
                className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold ${
                  darkMode
                    ? "bg-white text-black"
                    : "bg-black text-white"
                }`}
              >
                {adminName
                  .charAt(0)
                  .toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        {/* =================================================
            CONTENT
        ================================================= */}

        <main className="p-5 sm:p-8 max-w-[1600px] mx-auto">
          {/* WELCOME */}

          <section className="mb-8">
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
              <div>
                <p
                  className={`text-sm mb-2 ${mutedText}`}
                >
                  Welcome back,{" "}
                  {adminName} 👋
                </p>

                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                  Store Overview
                </h2>

                <p
                  className={`mt-2 ${mutedText}`}
                >
                  Monitor your store performance,
                  orders and inventory.
                </p>
              </div>

              <button
                onClick={fetchDashboard}
                disabled={refreshing}
                className={`self-start sm:self-auto flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition disabled:opacity-50 ${
                  darkMode
                    ? "bg-white text-black hover:bg-gray-200"
                    : "bg-black text-white hover:bg-gray-800"
                }`}
              >
                <span
                  className={
                    refreshing
                      ? "animate-spin"
                      : ""
                  }
                >
                  🔄
                </span>

                {refreshing
                  ? "Refreshing..."
                  : "Refresh"}
              </button>
            </div>
          </section>

          {/* =================================================
              PRIMARY STATS
          ================================================= */}

          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {statCards.map(
              (card) => (
                <div
                  key={card.title}
                  className={`rounded-2xl border p-6 shadow-sm hover:shadow-md transition ${cardBg}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <p
                        className={`text-sm ${mutedText}`}
                      >
                        {card.title}
                      </p>

                      <h3 className="text-2xl sm:text-3xl font-bold mt-3 truncate">
                        {card.value}
                      </h3>

                      <p
                        className={`text-xs mt-3 ${mutedText}`}
                      >
                        {card.subtitle}
                      </p>
                    </div>

                    <div
                      className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center text-2xl ${card.iconBg}`}
                    >
                      {card.icon}
                    </div>
                  </div>
                </div>
              )
            )}
          </section>

          {/* =================================================
              SECONDARY STATS
          ================================================= */}

          <section className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-5">
            <div
              className={`rounded-2xl border p-5 ${cardBg}`}
            >
              <div className="flex items-center justify-between">
                <p
                  className={`text-sm ${mutedText}`}
                >
                  Total Stock
                </p>

                <span className="text-xl">
                  📊
                </span>
              </div>

              <p className="text-2xl font-bold mt-3">
                {stats.totalStock.toLocaleString()}
              </p>

              <div
                className={`mt-4 h-2 rounded-full overflow-hidden ${
                  darkMode
                    ? "bg-gray-800"
                    : "bg-gray-100"
                }`}
              >
                <div
                  className={`h-full rounded-full ${
                    darkMode
                      ? "bg-white"
                      : "bg-black"
                  }`}
                  style={{
                    width: `${Math.min(
                      100,
                      stats.totalStock > 0
                        ? 75
                        : 0
                    )}%`,
                  }}
                />
              </div>
            </div>

            <div
              className={`rounded-2xl border p-5 ${cardBg}`}
            >
              <div className="flex items-center justify-between">
                <p
                  className={`text-sm ${mutedText}`}
                >
                  Total Sales
                </p>

                <span className="text-xl">
                  📈
                </span>
              </div>

              <p className="text-2xl font-bold mt-3">
                {stats.totalSales.toLocaleString()}
              </p>

              <p
                className={`text-xs mt-2 ${mutedText}`}
              >
                Completed store sales
              </p>
            </div>

            <div
              className={`rounded-2xl border p-5 ${cardBg}`}
            >
              <div className="flex items-center justify-between">
                <p
                  className={`text-sm ${mutedText}`}
                >
                  Inventory Health
                </p>

                <span className="text-xl">
                  {inventoryHealth.label ===
                  "Good"
                    ? "✅"
                    : "⚠️"}
                </span>
              </div>

              <p className="text-2xl font-bold mt-3">
                {inventoryHealth.label}
              </p>

              <p
                className={`text-xs mt-2 ${mutedText}`}
              >
                {inventoryHealth.percentage}%
                healthy inventory
              </p>
            </div>
          </section>

          {/* =================================================
              CHART + QUICK ACTIONS
          ================================================= */}

          <section className="grid grid-cols-1 xl:grid-cols-3 gap-5 mt-8">
            {/* CHART */}

            <div
              className={`xl:col-span-2 rounded-2xl border p-5 sm:p-6 ${cardBg}`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div>
                  <h2 className="text-xl font-bold">
                    Sales & Revenue
                  </h2>

                  <p
                    className={`text-sm mt-1 ${mutedText}`}
                  >
                    Monthly store performance
                  </p>
                </div>

                <span
                  className={`self-start px-3 py-2 rounded-lg text-xs ${
                    darkMode
                      ? "bg-gray-800 text-gray-400"
                      : "bg-gray-100 text-gray-500"
                  }`}
                >
                  Monthly
                </span>
              </div>

              <div className="w-full h-[330px]">
                {monthlySales.length > 0 ? (
                  <ResponsiveContainer
                    width="100%"
                    height="100%"
                  >
                    <LineChart
                      data={monthlySales}
                      margin={{
                        top: 10,
                        right: 10,
                        left: -20,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke={
                          darkMode
                            ? "#272727"
                            : "#eeeeee"
                        }
                      />

                      <XAxis
                        dataKey="month"
                        tick={{
                          fill: darkMode
                            ? "#9ca3af"
                            : "#6b7280",
                          fontSize: 12,
                        }}
                        axisLine={{
                          stroke:
                            darkMode
                              ? "#333"
                              : "#ddd",
                        }}
                      />

                      <YAxis
                        tick={{
                          fill: darkMode
                            ? "#9ca3af"
                            : "#6b7280",
                          fontSize: 12,
                        }}
                        axisLine={false}
                      />

                      <Tooltip
                        contentStyle={{
                          backgroundColor:
                            darkMode
                              ? "#111111"
                              : "#ffffff",
                          border:
                            darkMode
                              ? "1px solid #333"
                              : "1px solid #e5e7eb",
                          borderRadius:
                            "12px",
                          color: darkMode
                            ? "#ffffff"
                            : "#111111",
                        }}
                      />

                      <Legend />

                      <Line
                        type="monotone"
                        dataKey="sales"
                        name="Sales"
                        stroke="#4f46e5"
                        strokeWidth={3}
                        dot={{ r: 4 }}
                        activeDot={{ r: 6 }}
                      />

                      <Line
                        type="monotone"
                        dataKey="revenue"
                        name="Revenue"
                        stroke="#16a34a"
                        strokeWidth={3}
                        dot={{ r: 4 }}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl mb-3">
                        📊
                      </div>

                      <p
                        className={`text-sm ${mutedText}`}
                      >
                        No sales data available
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* QUICK ACTIONS */}

            <div
              className={`rounded-2xl border p-5 sm:p-6 ${cardBg}`}
            >
              <h2 className="text-xl font-bold">
                Quick Actions
              </h2>

              <p
                className={`text-sm mt-1 ${mutedText}`}
              >
                Manage your store quickly
              </p>

              <div className="space-y-3 mt-6">
                <button
                  onClick={() =>
                    goTo(
                      "/admin/products"
                    )
                  }
                  className={`w-full flex items-center gap-4 p-4 rounded-xl transition text-left ${
                    darkMode
                      ? "bg-white text-black hover:bg-gray-200"
                      : "bg-black text-white hover:bg-gray-800"
                  }`}
                >
                  <span className="text-2xl">
                    📦
                  </span>

                  <div>
                    <p className="font-semibold">
                      Manage Products
                    </p>

                    <p className="text-xs opacity-60">
                      Add, edit or remove
                    </p>
                  </div>
                </button>

                <button
                  onClick={() =>
                    goTo(
                      "/admin/orders"
                    )
                  }
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border transition text-left ${
                    darkMode
                      ? "border-gray-700 hover:bg-gray-800"
                      : "border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  <span className="text-2xl">
                    🛒
                  </span>

                  <div>
                    <p className="font-semibold">
                      Manage Orders
                    </p>

                    <p
                      className={`text-xs ${mutedText}`}
                    >
                      View customer orders
                    </p>
                  </div>
                </button>

                <button
                  onClick={() =>
                    goTo(
                      "/admin/users"
                    )
                  }
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border transition text-left ${
                    darkMode
                      ? "border-gray-700 hover:bg-gray-800"
                      : "border-gray-200 hover:bg-gray-100"
                  }`}
                >
                  <span className="text-2xl">
                    👥
                  </span>

                  <div>
                    <p className="font-semibold">
                      Manage Users
                    </p>

                    <p
                      className={`text-xs ${mutedText}`}
                    >
                      View registered users
                    </p>
                  </div>
                </button>
              </div>
            </div>
          </section>

          {/* =================================================
              INVENTORY ALERTS
          ================================================= */}

          <section className="mt-8">
            <div className="mb-5">
              <h2 className="text-xl font-bold">
                Inventory Alerts
              </h2>

              <p
                className={`text-sm mt-1 ${mutedText}`}
              >
                Products that need your attention
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div
                className={`rounded-2xl border p-6 ${
                  darkMode
                    ? "bg-yellow-950/20 border-yellow-900"
                    : "bg-yellow-50 border-yellow-200"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p
                      className={`text-sm font-medium ${
                        darkMode
                          ? "text-yellow-400"
                          : "text-yellow-700"
                      }`}
                    >
                      Low Stock
                    </p>

                    <h3
                      className={`text-4xl font-bold mt-2 ${
                        darkMode
                          ? "text-yellow-300"
                          : "text-yellow-900"
                      }`}
                    >
                      {
                        stats.lowStockProducts
                      }
                    </h3>

                    <p
                      className={`text-sm mt-2 ${
                        darkMode
                          ? "text-yellow-500"
                          : "text-yellow-700"
                      }`}
                    >
                      Products with 1–5 items remaining
                    </p>
                  </div>

                  <div className="w-12 h-12 rounded-xl bg-yellow-100 flex items-center justify-center text-2xl">
                    ⚠️
                  </div>
                </div>

                <button
                  onClick={() =>
                    goTo(
                      "/admin/products"
                    )
                  }
                  className="mt-6 bg-yellow-800 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-yellow-900 transition"
                >
                  Manage Stock
                </button>
              </div>

              <div
                className={`rounded-2xl border p-6 ${
                  darkMode
                    ? "bg-red-950/20 border-red-900"
                    : "bg-red-50 border-red-200"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <p
                      className={`text-sm font-medium ${
                        darkMode
                          ? "text-red-400"
                          : "text-red-700"
                      }`}
                    >
                      Out of Stock
                    </p>

                    <h3
                      className={`text-4xl font-bold mt-2 ${
                        darkMode
                          ? "text-red-300"
                          : "text-red-900"
                      }`}
                    >
                      {
                        stats.outOfStockProducts
                      }
                    </h3>

                    <p
                      className={`text-sm mt-2 ${
                        darkMode
                          ? "text-red-500"
                          : "text-red-700"
                      }`}
                    >
                      Products currently unavailable
                    </p>
                  </div>

                  <div className="w-12 h-12 rounded-xl bg-red-100 flex items-center justify-center text-2xl">
                    🚫
                  </div>
                </div>

                <button
                  onClick={() =>
                    goTo(
                      "/admin/products"
                    )
                  }
                  className="mt-6 bg-red-700 text-white px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-red-800 transition"
                >
                  Restock Products
                </button>
              </div>
            </div>
          </section>

          {/* =================================================
              STORE MANAGEMENT
          ================================================= */}

          <section className="mt-8">
            <div className="mb-5">
              <h2 className="text-xl font-bold">
                Store Management
              </h2>

              <p
                className={`text-sm mt-1 ${mutedText}`}
              >
                Manage different areas of your store
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {[
                {
                  path: "/admin/categories",
                  icon: "🗂️",
                  title: "Categories",
                  description:
                    "Manage product categories",
                  bg: darkMode
                    ? "bg-blue-950/30"
                    : "bg-blue-50",
                },
                {
                  path: "/admin/coupons",
                  icon: "🎟️",
                  title: "Coupons",
                  description:
                    "Create discount coupons",
                  bg: darkMode
                    ? "bg-green-950/30"
                    : "bg-green-50",
                },
                {
                  path: "/admin/reviews",
                  icon: "⭐",
                  title: "Reviews",
                  description:
                    "Manage customer reviews",
                  bg: darkMode
                    ? "bg-yellow-950/30"
                    : "bg-yellow-50",
                },
                {
                  path: "/admin/notifications",
                  icon: "🔔",
                  title: "Notifications",
                  description:
                    "Manage store notifications",
                  bg: darkMode
                    ? "bg-purple-950/30"
                    : "bg-purple-50",
                },
                {
                  path: "/admin/products",
                  icon: "✨",
                  title: "Featured Products",
                  description:
                    "Select products to feature",
                  bg: darkMode
                    ? "bg-pink-950/30"
                    : "bg-pink-50",
                },
                {
                  path: "/admin/products",
                  icon: "🔎",
                  title: "Product Search",
                  description:
                    "Search and filter products",
                  bg: darkMode
                    ? "bg-indigo-950/30"
                    : "bg-indigo-50",
                },
              ].map((item) => (
                <button
                  key={item.title}
                  onClick={() =>
                    goTo(item.path)
                  }
                  className={`rounded-2xl border p-6 text-left hover:-translate-y-1 hover:shadow-md transition ${cardBg}`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${item.bg}`}
                  >
                    {item.icon}
                  </div>

                  <h3 className="font-bold text-lg mt-5">
                    {item.title}
                  </h3>

                  <p
                    className={`text-sm mt-1 ${mutedText}`}
                  >
                    {item.description}
                  </p>
                </button>
              ))}
            </div>
          </section>

          {/* =================================================
              STORE STATISTICS
          ================================================= */}

          <section
            className={`mt-8 rounded-2xl border p-5 sm:p-6 ${cardBg}`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
              <div>
                <h2 className="text-xl font-bold">
                  Store Statistics
                </h2>

                <p
                  className={`text-sm mt-1 ${mutedText}`}
                >
                  Current store performance
                </p>
              </div>

              <span
                className={`self-start px-3 py-1.5 rounded-lg text-xs font-medium ${
                  darkMode
                    ? "bg-green-950/40 text-green-400"
                    : "bg-green-50 text-green-700"
                }`}
              >
                ● Live
              </span>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {[
                [
                  "Customers",
                  stats.totalUsers,
                ],
                [
                  "Products",
                  stats.totalProducts,
                ],
                [
                  "Orders",
                  stats.totalOrders,
                ],
                [
                  "Stock",
                  stats.totalStock,
                ],
                [
                  "Sales",
                  stats.totalSales,
                ],
                [
                  "Revenue",
                  `PKR ${Number(
                    stats.totalRevenue
                  ).toLocaleString()}`,
                ],
              ].map(
                ([label, value]) => (
                  <div key={label}>
                    <p
                      className={`text-xs ${mutedText}`}
                    >
                      {label}
                    </p>

                    <p className="text-xl font-bold mt-2">
                      {value}
                    </p>
                  </div>
                )
              )}
            </div>
          </section>

          {/* FOOTER */}

          <footer className="py-10 text-center">
            <p
              className={`text-sm font-medium ${mutedText}`}
            >
              ShopEase Admin Panel
            </p>

            <p
              className={`text-xs mt-1 ${
                darkMode
                  ? "text-gray-600"
                  : "text-gray-400"
              }`}
            >
              Manage your entire store from one place.
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default AdminDashboard;
