import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Search,
  X,
  Sun,
  Moon,
  Bell,
  Heart,
  ShoppingBag,
  Menu,
  User,
  LogOut,
  Package,
  Settings,
  Truck,
  CheckCircle,
  Clock,
  XCircle,
  ChevronRight,
} from "lucide-react";

import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();

  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  const [searchOpen, setSearchOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  // ==============================
  // DARK MODE
  // ==============================

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("darkMode", "true");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("darkMode", "false");
    }
  }, [darkMode]);

  const userId = user?._id || user?.id;

  // ==============================
  // LOAD NOTIFICATIONS
  // ==============================

  useEffect(() => {
    if (!userId) {
      setNotifications([]);
      return;
    }

    try {
      const saved = localStorage.getItem(`notifications_${userId}`);
      setNotifications(saved ? JSON.parse(saved) : []);
    } catch (error) {
      console.error("Notification storage error:", error);
      setNotifications([]);
    }
  }, [userId]);

  // ==============================
  // SAVE NOTIFICATIONS
  // ==============================

  useEffect(() => {
    if (!userId) return;

    localStorage.setItem(
      `notifications_${userId}`,
      JSON.stringify(notifications)
    );
  }, [notifications, userId]);

  // ==============================
  // FETCH ORDERS
  // ==============================

  const fetchUserOrders = async () => {
    if (!userId || !token) return;

    try {
      const response = await fetch(
        `http://https://ecommerce-website-seven-ashen.vercel.app/api/orders/my-orders/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (!response.ok) return;

      const orders = Array.isArray(data) ? data : [];

      const previousStatuses = JSON.parse(
        localStorage.getItem(`orderStatuses_${userId}`) || "{}"
      );

      const newStatuses = { ...previousStatuses };
      const newNotifications = [];

      orders.forEach((order) => {
        const orderId = order._id;

        if (!orderId) return;

        const currentStatus = order.orderStatus || "Pending";
        const previousStatus = previousStatuses[orderId];

        if (!previousStatus) {
          newStatuses[orderId] = currentStatus;
          return;
        }

        if (previousStatus !== currentStatus) {
          newStatuses[orderId] = currentStatus;

          const shortOrderId = orderId.slice(-8).toUpperCase();

          let title = "Order status updated";
          let message = `Your order #${shortOrderId} is now ${currentStatus}.`;
          let icon = <Package size={16} />;

          switch (currentStatus.toLowerCase()) {
            case "processing":
              title = "Order is being processed";
              message = `Your order #${shortOrderId} is now being processed.`;
              icon = <Settings size={16} />;
              break;

            case "shipped":
              title = "Your order has shipped";
              message = `Your order #${shortOrderId} has been shipped.`;
              icon = <Truck size={16} />;
              break;

            case "delivered":
              title = "Order delivered";
              message = `Your order #${shortOrderId} has been delivered successfully.`;
              icon = <CheckCircle size={16} />;
              break;

            case "cancelled":
              title = "Order cancelled";
              message = `Your order #${shortOrderId} has been cancelled.`;
              icon = <XCircle size={16} />;
              break;

            case "pending":
              title = "Order is pending";
              message = `Your order #${shortOrderId} is currently pending.`;
              icon = <Clock size={16} />;
              break;

            default:
              break;
          }

          newNotifications.push({
            id: `${orderId}_${currentStatus}_${Date.now()}`,
            orderId,
            title,
            message,
            icon: currentStatus,
            status: currentStatus,
            read: false,
            createdAt: new Date().toISOString(),
          });
        }
      });

      localStorage.setItem(
        `orderStatuses_${userId}`,
        JSON.stringify(newStatuses)
      );

      if (newNotifications.length > 0) {
        setNotifications((previous) =>
          [...newNotifications, ...previous].slice(0, 30)
        );
      }
    } catch (error) {
      console.error("Notification fetch error:", error);
    }
  };

  // ==============================
  // POLLING
  // ==============================

  useEffect(() => {
    if (!userId || !token) return;

    fetchUserOrders();

    const interval = setInterval(fetchUserOrders, 10000);

    return () => clearInterval(interval);
  }, [userId, token]);

  // ==============================
  // NOTIFICATIONS
  // ==============================

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const markAsRead = (notificationId) => {
    setNotifications((previous) =>
      previous.map((notification) =>
        notification.id === notificationId
          ? { ...notification, read: true }
          : notification
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((previous) =>
      previous.map((notification) => ({
        ...notification,
        read: true,
      }))
    );
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const openNotification = (notification) => {
    markAsRead(notification.id);
    setNotificationOpen(false);
    navigate("/my-orders");
  };

  // ==============================
  // LOGOUT
  // ==============================

  const handleLogout = () => {
    setNotificationOpen(false);
    setMobileMenu(false);
    setProfileOpen(false);

    logout();
    navigate("/");
  };

  // ==============================
  // SEARCH
  // ==============================

  const handleSearch = (e) => {
    e.preventDefault();

    const trimmedSearch = search.trim();

    if (!trimmedSearch) return;

    navigate(`/shop?search=${encodeURIComponent(trimmedSearch)}`);

    setSearchOpen(false);
    setSearch("");
  };

  const closeMobileMenu = () => {
    setMobileMenu(false);
  };

  // ==============================
  // TIME
  // ==============================

  const formatNotificationTime = (date) => {
    if (!date) return "";

    const notificationDate = new Date(date);

    if (isNaN(notificationDate.getTime())) return "";

    return notificationDate.toLocaleString("en-PK", {
      day: "numeric",
      month: "short",
      hour: "numeric",
      minute: "2-digit",
    });
  };

  // ==============================
  // NOTIFICATION ICON
  // ==============================

  const getNotificationIcon = (status) => {
    switch (status?.toLowerCase()) {
      case "processing":
        return <Settings size={17} />;

      case "shipped":
        return <Truck size={17} />;

      case "delivered":
        return <CheckCircle size={17} />;

      case "cancelled":
        return <XCircle size={17} />;

      case "pending":
        return <Clock size={17} />;

      default:
        return <Package size={17} />;
    }
  };

  return (
    <>
      {/* ==============================
          ANNOUNCEMENT BAR
      ============================== */}

      <div className="bg-[#173f35] text-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 h-9 flex items-center justify-center gap-3 text-[11px] sm:text-xs tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-[#d9eadf]" />

          <span>
            Free shipping on orders over{" "}
            <strong className="font-semibold">PKR 5,000</strong>
          </span>

          <span className="hidden sm:inline text-white/30">•</span>

          <span className="hidden sm:inline text-white/70">
            Easy 7-day returns
          </span>
        </div>
      </div>

      {/* ==============================
          MAIN NAVBAR
      ============================== */}

      <nav className="sticky top-0 z-50 bg-white/95 dark:bg-[#101412]/95 backdrop-blur-xl border-b border-gray-200/70 dark:border-gray-800/70">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8">
          <div className="h-[76px] flex items-center justify-between gap-6">

            {/* ==============================
                LOGO
            ============================== */}

            <Link
              to="/"
              onClick={closeMobileMenu}
              className="flex items-center gap-3 shrink-0 group"
            >
              <div className="w-10 h-10 rounded-xl bg-[#173f35] dark:bg-[#d9eadf] text-white dark:text-[#173f35] flex items-center justify-center font-black text-lg shadow-sm group-hover:scale-105 transition-transform">
                S
              </div>

              <div className="hidden sm:block">
                <div className="text-[18px] font-black tracking-tight text-gray-900 dark:text-white">
                  ShopEase
                </div>

                <div className="text-[9px] uppercase tracking-[0.18em] text-gray-400 dark:text-gray-500 mt-0.5">
                  Curated for you
                </div>
              </div>
            </Link>

            {/* ==============================
                DESKTOP NAVIGATION
            ============================== */}

            <div className="hidden lg:flex items-center gap-7 xl:gap-9">

              <Link
                to="/"
                className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-[#173f35] dark:hover:text-[#d9eadf] transition"
              >
                Home
              </Link>

              <Link
                to="/shop"
                className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-[#173f35] dark:hover:text-[#d9eadf] transition"
              >
                Shop
              </Link>

              <Link
                to="/categories"
                className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-[#173f35] dark:hover:text-[#d9eadf] transition"
              >
                Categories
              </Link>

              <Link
                to="/about"
                className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-[#173f35] dark:hover:text-[#d9eadf] transition"
              >
                About
              </Link>

              <Link
                to="/contact"
                className="text-sm font-medium text-gray-700 dark:text-gray-200 hover:text-[#173f35] dark:hover:text-[#d9eadf] transition"
              >
                Contact
              </Link>
            </div>

            {/* ==============================
                ACTIONS
            ============================== */}

            <div className="flex items-center gap-1">

              {/* SEARCH */}

              <button
                onClick={() => setSearchOpen((prev) => !prev)}
                className="w-10 h-10 rounded-full flex items-center justify-center text-gray-700 dark:text-gray-200 hover:bg-[#f3f7f5] dark:hover:bg-gray-800 hover:text-[#173f35] transition"
                title="Search"
              >
                {searchOpen ? (
                  <X size={20} strokeWidth={1.8} />
                ) : (
                  <Search size={19} strokeWidth={1.8} />
                )}
              </button>

              {/* DARK MODE */}

              <button
                onClick={() => setDarkMode((prev) => !prev)}
                className="hidden sm:flex w-10 h-10 rounded-full items-center justify-center text-gray-700 dark:text-gray-200 hover:bg-[#f3f7f5] dark:hover:bg-gray-800 hover:text-[#173f35] transition"
                title={darkMode ? "Light mode" : "Dark mode"}
              >
                {darkMode ? (
                  <Sun size={18} strokeWidth={1.8} />
                ) : (
                  <Moon size={18} strokeWidth={1.8} />
                )}
              </button>

              {/* NOTIFICATIONS */}

              {user && (
                <div className="relative">
                  <button
                    onClick={() =>
                      setNotificationOpen((prev) => !prev)
                    }
                    className="relative w-10 h-10 rounded-full flex items-center justify-center text-gray-700 dark:text-gray-200 hover:bg-[#f3f7f5] dark:hover:bg-gray-800 hover:text-[#173f35] transition"
                    title="Notifications"
                  >
                    <Bell size={19} strokeWidth={1.8} />

                    {unreadCount > 0 && (
                      <span className="absolute top-1 right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#e59a7b] text-white text-[9px] font-bold flex items-center justify-center border-2 border-white dark:border-[#101412]">
                        {unreadCount > 9 ? "9+" : unreadCount}
                      </span>
                    )}
                  </button>

                  {/* NOTIFICATION DROPDOWN */}

                  {notificationOpen && (
                    <div className="absolute right-0 top-[52px] w-[360px] max-w-[calc(100vw-30px)] bg-white dark:bg-[#151b18] rounded-2xl border border-gray-200 dark:border-gray-800 shadow-[0_20px_60px_rgba(0,0,0,0.15)] overflow-hidden">

                      <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
                        <div>
                          <h3 className="font-bold text-gray-900 dark:text-white">
                            Notifications
                          </h3>

                          <p className="text-[11px] text-gray-400 mt-1">
                            {unreadCount > 0
                              ? `${unreadCount} unread`
                              : "You're all caught up"}
                          </p>
                        </div>

                        {unreadCount > 0 && (
                          <button
                            onClick={markAllAsRead}
                            className="text-[11px] font-semibold text-[#173f35] dark:text-[#d9eadf] hover:underline"
                          >
                            Mark all read
                          </button>
                        )}
                      </div>

                      <div className="max-h-[360px] overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="py-12 text-center px-6">
                            <Bell
                              size={28}
                              className="mx-auto text-gray-300"
                            />

                            <h4 className="mt-3 font-semibold text-gray-800 dark:text-white">
                              No notifications
                            </h4>

                            <p className="text-xs text-gray-400 mt-1">
                              Your order updates will appear here.
                            </p>
                          </div>
                        ) : (
                          notifications.map((notification) => (
                            <button
                              key={notification.id}
                              onClick={() =>
                                openNotification(notification)
                              }
                              className={`w-full text-left flex gap-3 p-4 border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900 transition ${
                                !notification.read
                                  ? "bg-[#f3f8f5] dark:bg-[#19231f]"
                                  : ""
                              }`}
                            >
                              <div className="w-9 h-9 rounded-xl bg-[#173f35] text-white flex items-center justify-center shrink-0">
                                {getNotificationIcon(
                                  notification.status
                                )}
                              </div>

                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                                    {notification.title}
                                  </p>

                                  {!notification.read && (
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#e59a7b] shrink-0" />
                                  )}
                                </div>

                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                                  {notification.message}
                                </p>

                                <span className="text-[10px] text-gray-400 mt-1 block">
                                  {formatNotificationTime(
                                    notification.createdAt
                                  )}
                                </span>
                              </div>
                            </button>
                          ))
                        )}
                      </div>

                      {notifications.length > 0 && (
                        <div className="p-3 flex items-center justify-between border-t border-gray-100 dark:border-gray-800">
                          <button
                            onClick={() => {
                              setNotificationOpen(false);
                              navigate("/my-orders");
                            }}
                            className="text-xs font-semibold text-[#173f35] dark:text-[#d9eadf] flex items-center gap-1"
                          >
                            View My Orders
                            <ChevronRight size={13} />
                          </button>

                          <button
                            onClick={clearNotifications}
                            className="text-xs text-gray-400 hover:text-red-500"
                          >
                            Clear all
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* WISHLIST */}

              <Link
                to="/wishlist"
                className="relative w-10 h-10 rounded-full flex items-center justify-center text-gray-700 dark:text-gray-200 hover:bg-[#f3f7f5] dark:hover:bg-gray-800 hover:text-[#173f35] transition"
                title="Wishlist"
              >
                <Heart size={19} strokeWidth={1.8} />

                {wishlistCount > 0 && (
                  <span className="absolute top-1 right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#e59a7b] text-white text-[9px] font-bold flex items-center justify-center border-2 border-white dark:border-[#101412]">
                    {wishlistCount}
                  </span>
                )}
              </Link>

              {/* CART */}

              <Link
                to="/cart"
                className="relative w-10 h-10 rounded-full flex items-center justify-center text-gray-700 dark:text-gray-200 hover:bg-[#f3f7f5] dark:hover:bg-gray-800 hover:text-[#173f35] transition"
                title="Cart"
              >
                <ShoppingBag size={19} strokeWidth={1.8} />

                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 min-w-[17px] h-[17px] px-1 rounded-full bg-[#173f35] text-white text-[9px] font-bold flex items-center justify-center border-2 border-white dark:border-[#101412]">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* PROFILE / LOGIN */}

              {user ? (
                <div className="relative hidden md:block ml-2 pl-3 border-l border-gray-200 dark:border-gray-800">

                  <button
                    onClick={() => setProfileOpen((prev) => !prev)}
                    className="flex items-center gap-2.5 px-2 py-1.5 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-900 transition"
                  >
                    <div className="w-9 h-9 rounded-full bg-[#173f35] text-white flex items-center justify-center text-sm font-bold">
                      {user.name?.charAt(0).toUpperCase()}
                    </div>

                    <div className="hidden xl:block text-left">
                      <p className="text-xs font-semibold text-gray-900 dark:text-white max-w-[90px] truncate">
                        {user.name}
                      </p>

                      <p className="text-[10px] text-gray-400">
                        Account
                      </p>
                    </div>
                  </button>

                  {profileOpen && (
                    <div className="absolute right-0 top-[54px] w-48 bg-white dark:bg-[#151b18] border border-gray-200 dark:border-gray-800 rounded-2xl shadow-xl overflow-hidden">

                      <Link
                        to="/profile"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-900"
                      >
                        <User size={16} />
                        Profile
                      </Link>

                      <Link
                        to="/my-orders"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-900"
                      >
                        <Package size={16} />
                        My Orders
                      </Link>

                      <div className="border-t border-gray-100 dark:border-gray-800" />

                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20"
                      >
                        <LogOut size={16} />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to="/login"
                  className="hidden md:inline-flex ml-2 px-5 py-2.5 rounded-full bg-[#173f35] text-white text-xs font-semibold hover:bg-[#102f28] hover:-translate-y-0.5 shadow-sm hover:shadow-md transition-all"
                >
                  Login
                </Link>
              )}

              {/* MOBILE MENU */}

              <button
                onClick={() => setMobileMenu((prev) => !prev)}
                className="lg:hidden ml-1 w-10 h-10 rounded-full flex items-center justify-center text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                {mobileMenu ? (
                  <X size={21} />
                ) : (
                  <Menu size={21} />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* ==============================
            SEARCH PANEL
        ============================== */}

        {searchOpen && (
          <div className="border-t border-gray-100 dark:border-gray-800 bg-white dark:bg-[#101412]">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-8 py-4">
              <form onSubmit={handleSearch} className="flex gap-3">

                <div className="flex-1 flex items-center gap-3 px-4 h-12 rounded-xl bg-gray-100 dark:bg-gray-900 border border-transparent focus-within:border-[#173f35] transition">

                  <Search
                    size={18}
                    className="text-gray-400 shrink-0"
                  />

                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    autoFocus
                    placeholder="Search products..."
                    className="flex-1 bg-transparent outline-none text-sm text-gray-900 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 rounded-xl bg-[#173f35] text-white text-sm font-semibold hover:bg-[#102f28] transition"
                >
                  Search
                </button>
              </form>
            </div>
          </div>
        )}

        {/* ==============================
            MOBILE MENU
        ============================== */}

        {mobileMenu && (
          <div className="lg:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-[#101412]">

            <div className="px-5 py-5 space-y-1">

              {[
                ["Home", "/"],
                ["Shop", "/shop"],
                ["Categories", "/categories"],
                ["About", "/about"],
                ["Contact", "/contact"],
              ].map(([label, path]) => (
                <Link
                  key={path}
                  to={path}
                  onClick={closeMobileMenu}
                  className="flex items-center justify-between px-4 py-3.5 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-[#f3f8f5] dark:hover:bg-gray-900 hover:text-[#173f35] transition"
                >
                  {label}

                  <ChevronRight size={15} className="text-gray-400" />
                </Link>
              ))}

              {user && (
                <>
                  <Link
                    to="/profile"
                    onClick={closeMobileMenu}
                    className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-[#f3f8f5] dark:hover:bg-gray-900"
                  >
                    <User size={17} />
                    My Profile
                  </Link>

                  <Link
                    to="/my-orders"
                    onClick={closeMobileMenu}
                    className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-[#f3f8f5] dark:hover:bg-gray-900"
                  >
                    <Package size={17} />
                    My Orders
                  </Link>
                </>
              )}

              <div className="pt-4 mt-3 border-t border-gray-100 dark:border-gray-800">

                {user ? (
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gray-100 dark:bg-gray-900 text-sm font-semibold text-gray-800 dark:text-white"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                ) : (
                  <Link
                    to="/login"
                    onClick={closeMobileMenu}
                    className="w-full py-3 rounded-xl bg-[#173f35] text-white flex justify-center text-sm font-semibold hover:bg-[#102f28] transition"
                  >
                    Login
                  </Link>
                )}

              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

export default Navbar;