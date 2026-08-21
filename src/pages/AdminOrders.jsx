
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminOrders() {
  const navigate = useNavigate();

  const API_URL = "http://https://ecommerce-website-seven-ashen.vercel.app";

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  // ======================================================
  // DARK MODE
  // ======================================================

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  );

  const toggleDarkMode = () => {
    const newMode = !darkMode;

    setDarkMode(newMode);
    localStorage.setItem("darkMode", String(newMode));
  };

  // ======================================================
  // CHECK ADMIN
  // ======================================================

  const checkAdmin = () => {
    const token = localStorage.getItem("token");
    const userString = localStorage.getItem("user");

    if (!token || !userString) {
      navigate("/login");
      return false;
    }

    try {
      const user = JSON.parse(userString);

      if (user?.role !== "admin") {
        navigate("/");
        return false;
      }

      return true;
    } catch (error) {
      console.error("User JSON error:", error);

      localStorage.removeItem("token");
      localStorage.removeItem("user");

      navigate("/login");

      return false;
    }
  };

  // ======================================================
  // FETCH ORDERS
  // ======================================================

  const fetchOrders = async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");

      if (!checkAdmin()) {
        return;
      }

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/api/admin/orders`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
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
          data?.error ||
            data?.message ||
            `Failed to fetch orders (${response.status})`
        );
      }

      if (!Array.isArray(data)) {
        setOrders([]);
        return;
      }

      setOrders(data);
    } catch (error) {
      console.error("Orders error:", error);

      if (error.message?.includes("Failed to fetch")) {
        setError(
          "Backend server is not running. Please start your server on port 5000."
        );
      } else {
        setError(
          error.message || "Failed to load orders."
        );
      }
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // ======================================================
  // LOAD ORDERS
  // ======================================================

  useEffect(() => {
    fetchOrders();
  }, []);

  // ======================================================
  // UPDATE ORDER STATUS
  // ======================================================

  const updateOrderStatus = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);
      setError("");

      if (!checkAdmin()) {
        return;
      }

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/api/admin/orders/${orderId}/status`,
        {
          method: "PUT",

          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            status: newStatus,
          }),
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
          data?.error ||
            data?.message ||
            `Failed to update order status (${response.status})`
        );
      }

      // Backend orderStatus
      const updatedStatus =
        data?.order?.orderStatus || newStatus;

      const updatedAt =
        data?.order?.updatedAt ||
        new Date().toISOString();

      // Update frontend immediately
      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === orderId
            ? {
                ...order,
                orderStatus: updatedStatus,
                updatedAt,
              }
            : order
        )
      );
    } catch (error) {
      console.error("Status update error:", error);

      if (error.message?.includes("Failed to fetch")) {
        setError(
          "Backend server is not running. Please start your server on port 5000."
        );
      } else {
        setError(
          error.message ||
            "Failed to update order status."
        );
      }
    } finally {
      setUpdatingId(null);
    }
  };

  // ======================================================
  // STATUS STYLE
  // ======================================================

  const getStatusStyle = (status) => {
    switch (status?.toLowerCase()) {
      case "delivered":
        return darkMode
          ? "bg-green-950 text-green-400 border-green-900"
          : "bg-green-50 text-green-700 border-green-200";

      case "shipped":
        return darkMode
          ? "bg-blue-950 text-blue-400 border-blue-900"
          : "bg-blue-50 text-blue-700 border-blue-200";

      case "processing":
        return darkMode
          ? "bg-yellow-950 text-yellow-400 border-yellow-900"
          : "bg-yellow-50 text-yellow-700 border-yellow-200";

      case "cancelled":
        return darkMode
          ? "bg-red-950 text-red-400 border-red-900"
          : "bg-red-50 text-red-700 border-red-200";

      case "pending":
      default:
        return darkMode
          ? "bg-gray-800 text-gray-300 border-gray-700"
          : "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  // ======================================================
  // GET ORDER STATUS
  // ======================================================

  const getOrderStatus = (order) => {
    return order?.orderStatus || "Pending";
  };

  // ======================================================
  // SEARCH
  // ======================================================

  const filteredOrders = useMemo(() => {
    const searchText = search.toLowerCase().trim();

    if (!searchText) {
      return orders;
    }

    return orders.filter((order) => {
      const orderId =
        order._id?.toLowerCase() || "";

      const customerName =
        order.customer?.name?.toLowerCase() ||
        order.userId?.name?.toLowerCase() ||
        "";

      const customerEmail =
        order.customer?.email?.toLowerCase() ||
        order.userId?.email?.toLowerCase() ||
        "";

      return (
        orderId.includes(searchText) ||
        customerName.includes(searchText) ||
        customerEmail.includes(searchText)
      );
    });
  }, [orders, search]);

  // ======================================================
  // ORDER STATS
  // ======================================================

  const stats = useMemo(() => {
    return {
      total: orders.length,

      pending: orders.filter(
        (order) =>
          order.orderStatus?.toLowerCase() ===
          "pending"
      ).length,

      processing: orders.filter(
        (order) =>
          order.orderStatus?.toLowerCase() ===
          "processing"
      ).length,

      shipped: orders.filter(
        (order) =>
          order.orderStatus?.toLowerCase() ===
          "shipped"
      ).length,

      delivered: orders.filter(
        (order) =>
          order.orderStatus?.toLowerCase() ===
          "delivered"
      ).length,

      cancelled: orders.filter(
        (order) =>
          order.orderStatus?.toLowerCase() ===
          "cancelled"
      ).length,

      revenue: orders.reduce(
        (total, order) => {
          if (
            order.orderStatus?.toLowerCase() ===
            "cancelled"
          ) {
            return total;
          }

          return (
            total +
            Number(order.total || 0)
          );
        },
        0
      ),
    };
  }, [orders]);

  // ======================================================
  // FORMAT DATE
  // ======================================================

  const formatDate = (date) => {
    if (!date) {
      return "—";
    }

    const formattedDate = new Date(date);

    if (isNaN(formattedDate.getTime())) {
      return "—";
    }

    return formattedDate.toLocaleDateString(
      "en-PK",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  // ======================================================
  // ITEMS COUNT
  // ======================================================

  const getItemsCount = (order) => {
    if (Array.isArray(order.products)) {
      return order.products.reduce(
        (total, product) =>
          total +
          Number(product.quantity || 0),
        0
      );
    }

    return 0;
  };

  // ======================================================
  // LOADING
  // ======================================================

  if (loading) {
    return (
      <div
        className={`min-h-screen flex items-center justify-center ${
          darkMode
            ? "bg-gray-950 text-white"
            : "bg-gray-50 text-gray-900"
        }`}
      >
        <div className="text-center">
          <div
            className={`w-11 h-11 border-4 rounded-full animate-spin mx-auto ${
              darkMode
                ? "border-gray-700 border-t-white"
                : "border-gray-200 border-t-black"
            }`}
          />

          <p
            className={`mt-4 text-sm ${
              darkMode
                ? "text-gray-400"
                : "text-gray-500"
            }`}
          >
            Loading orders...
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
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? "bg-gray-950 text-white"
          : "bg-gray-50 text-gray-900"
      }`}
    >
      {/* HEADER */}

      <header
        className={`border-b ${
          darkMode
            ? "bg-gray-900 border-gray-800"
            : "bg-white border-gray-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-5">

          <button
            onClick={() => navigate("/admin")}
            className={`text-sm mb-3 ${
              darkMode
                ? "text-gray-400 hover:text-white"
                : "text-gray-500 hover:text-black"
            }`}
          >
            ← Back to Dashboard
          </button>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

            <div>
              <h1 className="text-3xl font-bold tracking-tight">
                Orders Management
              </h1>

              <p
                className={`mt-1 text-sm ${
                  darkMode
                    ? "text-gray-400"
                    : "text-gray-500"
                }`}
              >
                View, track and manage customer
                orders
              </p>
            </div>

            <div className="flex items-center gap-3">

              {/* DARK MODE */}

              <button
                onClick={toggleDarkMode}
                aria-label="Toggle dark mode"
                className={`relative w-14 h-7 rounded-full ${
                  darkMode
                    ? "bg-white"
                    : "bg-gray-300"
                }`}
              >
                <div
                  className={`absolute top-1 w-5 h-5 rounded-full flex items-center justify-center ${
                    darkMode
                      ? "left-8 bg-black"
                      : "left-1 bg-white"
                  }`}
                >
                  <span className="text-xs">
                    {darkMode ? "☾" : "☀"}
                  </span>
                </div>
              </button>

              {/* REFRESH */}

              <button
                onClick={() => fetchOrders(true)}
                disabled={refreshing}
                className={`px-4 py-2.5 rounded-xl border text-sm font-medium disabled:opacity-50 ${
                  darkMode
                    ? "border-gray-700 hover:bg-gray-800"
                    : "border-gray-200 hover:bg-gray-50"
                }`}
              >
                {refreshing
                  ? "Refreshing..."
                  : "↻ Refresh"}
              </button>

            </div>
          </div>
        </div>
      </header>

      {/* MAIN */}

      <main className="max-w-7xl mx-auto px-6 py-10">

        {/* ERROR */}

        {error && (
          <div
            className={`mb-6 rounded-2xl px-5 py-4 border ${
              darkMode
                ? "bg-red-950/40 border-red-900 text-red-400"
                : "bg-red-50 border-red-200 text-red-600"
            }`}
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

              <div>
                <p className="font-semibold">
                  Something went wrong
                </p>

                <p className="text-sm mt-1">
                  {error}
                </p>
              </div>

              <button
                onClick={() => fetchOrders()}
                className={`px-4 py-2 rounded-lg text-sm font-medium ${
                  darkMode
                    ? "bg-white text-black"
                    : "bg-black text-white"
                }`}
              >
                Try Again
              </button>

            </div>
          </div>
        )}

        {/* STATS */}

        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">

          <div className={`border rounded-2xl p-5 ${
            darkMode
              ? "bg-gray-900 border-gray-800"
              : "bg-white border-gray-200"
          }`}>
            <p className="text-sm text-gray-500">
              Total
            </p>
            <p className="text-2xl font-bold mt-1">
              {stats.total}
            </p>
          </div>

          <div className={`border rounded-2xl p-5 ${
            darkMode
              ? "bg-gray-900 border-gray-800"
              : "bg-white border-gray-200"
          }`}>
            <p className="text-sm text-gray-500">
              Pending
            </p>
            <p className="text-2xl font-bold mt-1 text-yellow-500">
              {stats.pending}
            </p>
          </div>

          <div className={`border rounded-2xl p-5 ${
            darkMode
              ? "bg-gray-900 border-gray-800"
              : "bg-white border-gray-200"
          }`}>
            <p className="text-sm text-gray-500">
              Processing
            </p>
            <p className="text-2xl font-bold mt-1 text-orange-500">
              {stats.processing}
            </p>
          </div>

          <div className={`border rounded-2xl p-5 ${
            darkMode
              ? "bg-gray-900 border-gray-800"
              : "bg-white border-gray-200"
          }`}>
            <p className="text-sm text-gray-500">
              Shipped
            </p>
            <p className="text-2xl font-bold mt-1 text-blue-500">
              {stats.shipped}
            </p>
          </div>

          <div className={`border rounded-2xl p-5 ${
            darkMode
              ? "bg-gray-900 border-gray-800"
              : "bg-white border-gray-200"
          }`}>
            <p className="text-sm text-gray-500">
              Delivered
            </p>
            <p className="text-2xl font-bold mt-1 text-green-500">
              {stats.delivered}
            </p>
          </div>

          <div className={`border rounded-2xl p-5 ${
            darkMode
              ? "bg-gray-900 border-gray-800"
              : "bg-white border-gray-200"
          }`}>
            <p className="text-sm text-gray-500">
              Revenue
            </p>

            <p className="text-lg font-bold mt-2">
              PKR {stats.revenue.toLocaleString()}
            </p>
          </div>

        </div>

        {/* SEARCH */}

        <div
          className={`border rounded-2xl p-5 mb-6 ${
            darkMode
              ? "bg-gray-900 border-gray-800"
              : "bg-white border-gray-200"
          }`}
        >
          <div className="relative">

            <span className="absolute left-4 top-1/2 -translate-y-1/2">
              🔎
            </span>

            <input
              type="text"
              placeholder="Search by order ID, customer name or email..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className={`w-full border rounded-xl pl-11 pr-4 py-3 outline-none ${
                darkMode
                  ? "bg-gray-950 border-gray-700 text-white"
                  : "bg-white border-gray-200 text-black"
              }`}
            />

          </div>

          <div className="flex justify-between items-center mt-4">

            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-semibold">
                {filteredOrders.length}
              </span>{" "}
              of{" "}
              <span className="font-semibold">
                {orders.length}
              </span>{" "}
              orders
            </p>

            {search && (
              <button
                onClick={() => setSearch("")}
                className="text-sm font-medium"
              >
                Clear search
              </button>
            )}

          </div>
        </div>

        {/* ORDERS */}

        <div
          className={`border rounded-2xl overflow-hidden ${
            darkMode
              ? "bg-gray-900 border-gray-800"
              : "bg-white border-gray-200"
          }`}
        >

          {/* DESKTOP */}

          <div className="hidden lg:block overflow-x-auto">

            <table className="w-full">

              <thead
                className={`border-b ${
                  darkMode
                    ? "bg-gray-950 border-gray-800"
                    : "bg-gray-50 border-gray-200"
                }`}
              >
                <tr>

                  <th className="text-left px-6 py-4 text-xs uppercase tracking-wide">
                    Order
                  </th>

                  <th className="text-left px-6 py-4 text-xs uppercase tracking-wide">
                    Customer
                  </th>

                  <th className="text-left px-6 py-4 text-xs uppercase tracking-wide">
                    Items
                  </th>

                  <th className="text-left px-6 py-4 text-xs uppercase tracking-wide">
                    Total
                  </th>

                  <th className="text-left px-6 py-4 text-xs uppercase tracking-wide">
                    Date
                  </th>

                  <th className="text-left px-6 py-4 text-xs uppercase tracking-wide">
                    Status
                  </th>

                </tr>
              </thead>

              <tbody>

                {filteredOrders.map((order) => {

                  const status =
                    getOrderStatus(order);

                  const itemsCount =
                    getItemsCount(order);

                  return (
                    <tr
                      key={order._id}
                      className={`border-b ${
                        darkMode
                          ? "border-gray-800 hover:bg-gray-800/50"
                          : "border-gray-100 hover:bg-gray-50"
                      }`}
                    >

                      <td className="px-6 py-5">
                        <span className="font-mono text-sm font-semibold">
                          #
                          {order._id
                            ?.slice(-6)
                            .toUpperCase()}
                        </span>
                      </td>

                      <td className="px-6 py-5">

                        <p className="font-semibold">
                          {order.customer?.name ||
                            order.userId?.name ||
                            "Guest"}
                        </p>

                        <p className="text-sm mt-1 text-gray-500">
                          {order.customer?.email ||
                            order.userId?.email ||
                            "No email"}
                        </p>

                      </td>

                      <td className="px-6 py-5">
                        {itemsCount}{" "}
                        {itemsCount === 1
                          ? "item"
                          : "items"}
                      </td>

                      <td className="px-6 py-5">
                        <span className="font-bold">
                          PKR{" "}
                          {Number(
                            order.total || 0
                          ).toLocaleString()}
                        </span>
                      </td>

                      <td className="px-6 py-5 text-sm text-gray-500">
                        {formatDate(
                          order.createdAt
                        )}
                      </td>

                      <td className="px-6 py-5">

                        <div className="flex flex-col gap-2">

                          <span
                            className={`inline-flex w-fit px-3 py-1.5 rounded-full border text-xs font-semibold ${getStatusStyle(
                              status
                            )}`}
                          >
                            {status}
                          </span>

                          <select
                            value={status}
                            disabled={
                              updatingId ===
                              order._id
                            }
                            onChange={(e) =>
                              updateOrderStatus(
                                order._id,
                                e.target.value
                              )
                            }
                            className={`border rounded-lg px-3 py-2 text-sm ${
                              darkMode
                                ? "bg-gray-950 border-gray-700 text-white"
                                : "bg-white border-gray-200 text-black"
                            } disabled:opacity-50`}
                          >

                            <option value="Pending">
                              Pending
                            </option>

                            <option value="Processing">
                              Processing
                            </option>

                            <option value="Shipped">
                              Shipped
                            </option>

                            <option value="Delivered">
                              Delivered
                            </option>

                            <option value="Cancelled">
                              Cancelled
                            </option>

                          </select>

                          {updatingId ===
                            order._id && (
                            <span className="text-xs text-gray-500">
                              Updating...
                            </span>
                          )}

                        </div>

                      </td>

                    </tr>
                  );
                })}

              </tbody>

            </table>

          </div>

          {/* MOBILE */}

          <div className="lg:hidden divide-y divide-gray-200 dark:divide-gray-800">

            {filteredOrders.map((order) => {

              const status =
                getOrderStatus(order);

              const itemsCount =
                getItemsCount(order);

              return (
                <div
                  key={order._id}
                  className="p-5"
                >

                  <div className="flex items-start justify-between gap-4">

                    <div>

                      <p className="font-mono text-sm font-bold">
                        #
                        {order._id
                          ?.slice(-6)
                          .toUpperCase()}
                      </p>

                      <p className="text-xs mt-1 text-gray-500">
                        {formatDate(
                          order.createdAt
                        )}
                      </p>

                    </div>

                    <span
                      className={`inline-flex px-3 py-1.5 rounded-full border text-xs font-semibold ${getStatusStyle(
                        status
                      )}`}
                    >
                      {status}
                    </span>

                  </div>

                  <div className="mt-5">

                    <p className="font-semibold">
                      {order.customer?.name ||
                        order.userId?.name ||
                        "Guest"}
                    </p>

                    <p className="text-sm mt-1 text-gray-500">
                      {order.customer?.email ||
                        order.userId?.email ||
                        "No email"}
                    </p>

                    {order.customer?.phone && (
                      <p className="text-sm mt-1 text-gray-500">
                        {order.customer.phone}
                      </p>
                    )}

                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-5">

                    <div
                      className={`rounded-xl p-3 ${
                        darkMode
                          ? "bg-gray-950"
                          : "bg-gray-50"
                      }`}
                    >
                      <p className="text-xs text-gray-500">
                        Items
                      </p>

                      <p className="font-semibold mt-1">
                        {itemsCount}
                      </p>
                    </div>

                    <div
                      className={`rounded-xl p-3 ${
                        darkMode
                          ? "bg-gray-950"
                          : "bg-gray-50"
                      }`}
                    >
                      <p className="text-xs text-gray-500">
                        Total
                      </p>

                      <p className="font-semibold mt-1">
                        PKR{" "}
                        {Number(
                          order.total || 0
                        ).toLocaleString()}
                      </p>
                    </div>

                  </div>

                  {order.paymentMethod && (
                    <div
                      className={`mt-4 rounded-xl p-3 ${
                        darkMode
                          ? "bg-gray-950"
                          : "bg-gray-50"
                      }`}
                    >
                      <p className="text-xs text-gray-500">
                        Payment Method
                      </p>

                      <p className="font-semibold mt-1 uppercase">
                        {order.paymentMethod}
                      </p>
                    </div>
                  )}

                  <div className="mt-4">

                    <label className="block text-xs font-medium mb-2 text-gray-500">
                      Update Status
                    </label>

                    <select
                      value={status}
                      disabled={
                        updatingId ===
                        order._id
                      }
                      onChange={(e) =>
                        updateOrderStatus(
                          order._id,
                          e.target.value
                        )
                      }
                      className={`w-full border rounded-xl px-3 py-3 text-sm ${
                        darkMode
                          ? "bg-gray-950 border-gray-700 text-white"
                          : "bg-white border-gray-200 text-black"
                      } disabled:opacity-50`}
                    >

                      <option value="Pending">
                        Pending
                      </option>

                      <option value="Processing">
                        Processing
                      </option>

                      <option value="Shipped">
                        Shipped
                      </option>

                      <option value="Delivered">
                        Delivered
                      </option>

                      <option value="Cancelled">
                        Cancelled
                      </option>

                    </select>

                    {updatingId ===
                      order._id && (
                      <p className="text-xs mt-2 text-gray-500">
                        Updating order...
                      </p>
                    )}

                  </div>

                </div>
              );
            })}

          </div>

          {/* EMPTY */}

          {filteredOrders.length === 0 && (
            <div className="text-center py-20 px-6">

              <div className="text-5xl mb-5">
                📦
              </div>

              <h2 className="text-xl font-bold">
                No orders found
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                {search
                  ? "Try searching with another order ID, name or email."
                  : "There are no customer orders yet."}
              </p>

              {search && (
                <button
                  onClick={() => setSearch("")}
                  className={`mt-5 px-5 py-2.5 rounded-xl text-sm font-medium ${
                    darkMode
                      ? "bg-white text-black"
                      : "bg-black text-white"
                  }`}
                >
                  Clear Search
                </button>
              )}

            </div>
          )}

        </div>
      </main>
    </div>
  );
}

export default AdminOrders;
