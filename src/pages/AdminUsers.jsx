import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminUsers() {
  const navigate = useNavigate();

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // ======================================================
  // DARK MODE
  // ======================================================

  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("darkMode") === "true"
  );

  const toggleDarkMode = () => {
    const newMode = !darkMode;

    setDarkMode(newMode);
    localStorage.setItem("darkMode", newMode);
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
  // FETCH USERS
  // ======================================================

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      if (!checkAdmin()) {
        return;
      }

      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://https://ecommerce-website-seven-ashen.vercel.app/api/admin/users",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      let data;

      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (!response.ok) {
        throw new Error(
          data?.message ||
            data?.error ||
            `Failed to fetch users (${response.status})`
        );
      }

      if (!Array.isArray(data)) {
        setUsers([]);
        return;
      }

      setUsers(data);
    } catch (error) {
      console.error("Users error:", error);

      if (error.message?.includes("Failed to fetch")) {
        setError(
          "Backend server is not running. Please start your server on port 5000."
        );
      } else {
        setError(
          error.message || "Failed to load users"
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // ======================================================
  // FILTER USERS
  // ======================================================

  const filteredUsers = users.filter((user) => {
    const searchText = search.toLowerCase().trim();

    if (!searchText) {
      return true;
    }

    const name =
      user.name?.toLowerCase() || "";

    const email =
      user.email?.toLowerCase() || "";

    const role =
      user.role?.toLowerCase() || "";

    return (
      name.includes(searchText) ||
      email.includes(searchText) ||
      role.includes(searchText)
    );
  });

  // ======================================================
  // USER STATS
  // ======================================================

  const adminCount = users.filter(
    (user) => user.role === "admin"
  ).length;

  const customerCount = users.filter(
    (user) => user.role !== "admin"
  ).length;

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
            Loading users...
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
      {/* ==================================================
          HEADER
      ================================================== */}

      <header
        className={`border-b transition-colors ${
          darkMode
            ? "bg-gray-900 border-gray-800"
            : "bg-white border-gray-200"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">

            {/* LEFT */}

            <div>
              <button
                onClick={() => navigate("/admin")}
                className={`text-sm mb-2 transition ${
                  darkMode
                    ? "text-gray-400 hover:text-white"
                    : "text-gray-500 hover:text-black"
                }`}
              >
                ← Back to Dashboard
              </button>

              <h1 className="text-2xl md:text-3xl font-bold">
                Users Management
              </h1>

              <p
                className={`text-sm mt-1 ${
                  darkMode
                    ? "text-gray-400"
                    : "text-gray-500"
                }`}
              >
                Manage registered ShopEase users
              </p>
            </div>

            {/* RIGHT */}

            <div className="flex items-center gap-3">

              {/* DARK MODE */}

              <button
                onClick={toggleDarkMode}
                aria-label="Toggle dark mode"
                className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${
                  darkMode
                    ? "bg-white"
                    : "bg-gray-300"
                }`}
              >
                <div
                  className={`absolute top-1 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300 ${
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

              {/* TOTAL */}

              <div
                className={`px-5 py-3 rounded-xl min-w-[125px] ${
                  darkMode
                    ? "bg-white text-black"
                    : "bg-black text-white"
                }`}
              >
                <p
                  className={`text-xs ${
                    darkMode
                      ? "text-gray-500"
                      : "text-gray-300"
                  }`}
                >
                  Total Users
                </p>

                <p className="text-2xl font-bold leading-tight">
                  {users.length}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ==================================================
          MAIN
      ================================================== */}

      <main className="max-w-7xl mx-auto px-6 py-8 md:py-10">

        {/* ==================================================
            ERROR
        ================================================== */}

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
                  Unable to load users
                </p>

                <p className="text-sm mt-1">
                  {error}
                </p>
              </div>

              <button
                onClick={fetchUsers}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                  darkMode
                    ? "bg-white text-black hover:bg-gray-200"
                    : "bg-black text-white hover:bg-gray-800"
                }`}
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {/* ==================================================
            STATS
        ================================================== */}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

          {/* TOTAL */}

          <div
            className={`border rounded-2xl p-5 transition-colors ${
              darkMode
                ? "bg-gray-900 border-gray-800"
                : "bg-white border-gray-200"
            }`}
          >
            <p
              className={`text-sm ${
                darkMode
                  ? "text-gray-400"
                  : "text-gray-500"
              }`}
            >
              Total Users
            </p>

            <div className="flex items-end justify-between mt-2">
              <h2 className="text-3xl font-bold">
                {users.length}
              </h2>

              <span className="text-2xl">
                👥
              </span>
            </div>
          </div>

          {/* CUSTOMERS */}

          <div
            className={`border rounded-2xl p-5 transition-colors ${
              darkMode
                ? "bg-gray-900 border-gray-800"
                : "bg-white border-gray-200"
            }`}
          >
            <p
              className={`text-sm ${
                darkMode
                  ? "text-gray-400"
                  : "text-gray-500"
              }`}
            >
              Customers
            </p>

            <div className="flex items-end justify-between mt-2">
              <h2 className="text-3xl font-bold">
                {customerCount}
              </h2>

              <span className="text-2xl">
                🛍️
              </span>
            </div>
          </div>

          {/* ADMINS */}

          <div
            className={`border rounded-2xl p-5 transition-colors ${
              darkMode
                ? "bg-gray-900 border-gray-800"
                : "bg-white border-gray-200"
            }`}
          >
            <p
              className={`text-sm ${
                darkMode
                  ? "text-gray-400"
                  : "text-gray-500"
              }`}
            >
              Administrators
            </p>

            <div className="flex items-end justify-between mt-2">
              <h2 className="text-3xl font-bold">
                {adminCount}
              </h2>

              <span className="text-2xl">
                🛡️
              </span>
            </div>
          </div>
        </div>

        {/* ==================================================
            SEARCH
        ================================================== */}

        <div
          className={`border rounded-2xl p-5 mb-6 transition-colors ${
            darkMode
              ? "bg-gray-900 border-gray-800"
              : "bg-white border-gray-200"
          }`}
        >
          <div className="relative">
            <span
              className={`absolute left-4 top-1/2 -translate-y-1/2 ${
                darkMode
                  ? "text-gray-500"
                  : "text-gray-400"
              }`}
            >
              🔍
            </span>

            <input
              type="text"
              placeholder="Search users by name, email or role..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className={`w-full border rounded-xl pl-11 pr-4 py-3 outline-none transition ${
                darkMode
                  ? "bg-gray-950 border-gray-700 text-white placeholder-gray-500 focus:border-white"
                  : "bg-white border-gray-200 text-black placeholder-gray-400 focus:border-black"
              }`}
            />
          </div>

          <div className="flex justify-between items-center mt-4">
            <p
              className={`text-sm ${
                darkMode
                  ? "text-gray-400"
                  : "text-gray-500"
              }`}
            >
              Showing{" "}
              <span
                className={`font-semibold ${
                  darkMode
                    ? "text-white"
                    : "text-black"
                }`}
              >
                {filteredUsers.length}
              </span>{" "}
              users
            </p>

            {search && (
              <button
                onClick={() => setSearch("")}
                className={`text-sm font-medium ${
                  darkMode
                    ? "text-gray-300 hover:text-white"
                    : "text-gray-500 hover:text-black"
                }`}
              >
                Clear search
              </button>
            )}
          </div>
        </div>

        {/* ==================================================
            USERS TABLE
        ================================================== */}

        <div
          className={`border rounded-2xl overflow-hidden transition-colors ${
            darkMode
              ? "bg-gray-900 border-gray-800"
              : "bg-white border-gray-200"
          }`}
        >
          <div className="overflow-x-auto">

            <table className="w-full min-w-[850px]">

              {/* HEADER */}

              <thead
                className={`border-b ${
                  darkMode
                    ? "bg-gray-950 border-gray-800"
                    : "bg-gray-50 border-gray-200"
                }`}
              >
                <tr>

                  <th className="text-left px-6 py-4 text-xs uppercase tracking-wide font-semibold">
                    User
                  </th>

                  <th className="text-left px-6 py-4 text-xs uppercase tracking-wide font-semibold">
                    Email
                  </th>

                  <th className="text-left px-6 py-4 text-xs uppercase tracking-wide font-semibold">
                    Role
                  </th>

                  <th className="text-left px-6 py-4 text-xs uppercase tracking-wide font-semibold">
                    Joined
                  </th>

                  <th className="text-left px-6 py-4 text-xs uppercase tracking-wide font-semibold">
                    User ID
                  </th>

                </tr>
              </thead>

              {/* BODY */}

              <tbody>

                {filteredUsers.map((user) => {

                  const initials =
                    user.name
                      ?.split(" ")
                      .map((word) =>
                        word.charAt(0)
                      )
                      .join("")
                      .slice(0, 2)
                      .toUpperCase() || "U";

                  const isAdmin =
                    user.role === "admin";

                  return (
                    <tr
                      key={user._id}
                      className={`border-b transition ${
                        darkMode
                          ? "border-gray-800 hover:bg-gray-800/50"
                          : "border-gray-100 hover:bg-gray-50"
                      }`}
                    >

                      {/* USER */}

                      <td className="px-6 py-5">

                        <div className="flex items-center gap-3">

                          <div
                            className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-sm ${
                              isAdmin
                                ? darkMode
                                  ? "bg-white text-black"
                                  : "bg-black text-white"
                                : darkMode
                                ? "bg-gray-800 text-gray-200"
                                : "bg-gray-100 text-gray-700"
                            }`}
                          >
                            {initials}
                          </div>

                          <div>
                            <p className="font-semibold">
                              {user.name ||
                                "Unnamed User"}
                            </p>

                            <p
                              className={`text-xs mt-0.5 ${
                                darkMode
                                  ? "text-gray-500"
                                  : "text-gray-400"
                              }`}
                            >
                              {isAdmin
                                ? "Administrator"
                                : "Customer"}
                            </p>
                          </div>

                        </div>

                      </td>

                      {/* EMAIL */}

                      <td className="px-6 py-5">

                        <span
                          className={`text-sm ${
                            darkMode
                              ? "text-gray-300"
                              : "text-gray-600"
                          }`}
                        >
                          {user.email || "—"}
                        </span>

                      </td>

                      {/* ROLE */}

                      <td className="px-6 py-5">

                        {isAdmin ? (
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${
                              darkMode
                                ? "bg-purple-950/60 text-purple-300"
                                : "bg-purple-100 text-purple-700"
                            }`}
                          >
                            <span>●</span>
                            Admin
                          </span>
                        ) : (
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold ${
                              darkMode
                                ? "bg-gray-800 text-gray-300"
                                : "bg-gray-100 text-gray-600"
                            }`}
                          >
                            <span>●</span>
                            User
                          </span>
                        )}

                      </td>

                      {/* JOINED */}

                      <td className="px-6 py-5">

                        <span
                          className={`text-sm ${
                            darkMode
                              ? "text-gray-300"
                              : "text-gray-600"
                          }`}
                        >
                          {user.createdAt
                            ? new Date(
                                user.createdAt
                              ).toLocaleDateString(
                                "en-GB",
                                {
                                  day: "2-digit",
                                  month: "short",
                                  year: "numeric",
                                }
                              )
                            : "—"}
                        </span>

                      </td>

                      {/* USER ID */}

                      <td className="px-6 py-5">

                        <div className="flex items-center gap-2">

                          <span
                            title={user._id}
                            className={`text-xs font-mono max-w-[150px] truncate ${
                              darkMode
                                ? "text-gray-500"
                                : "text-gray-400"
                            }`}
                          >
                            {user._id || "—"}
                          </span>

                        </div>

                      </td>

                    </tr>
                  );
                })}

              </tbody>
            </table>
          </div>

          {/* ==================================================
              EMPTY STATE
          ================================================== */}

          {filteredUsers.length === 0 && (
            <div className="text-center py-16 px-6">

              <div className="text-5xl mb-4">
                👥
              </div>

              <h2 className="text-xl font-bold">
                No users found
              </h2>

              <p
                className={`mt-2 text-sm ${
                  darkMode
                    ? "text-gray-400"
                    : "text-gray-500"
                }`}
              >
                {search
                  ? "Try searching with another name, email or role."
                  : "There are no registered users yet."}
              </p>

              {search && (
                <button
                  onClick={() => setSearch("")}
                  className={`mt-5 px-5 py-2.5 rounded-xl text-sm font-medium transition ${
                    darkMode
                      ? "bg-white text-black hover:bg-gray-200"
                      : "bg-black text-white hover:bg-gray-800"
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

export default AdminUsers;