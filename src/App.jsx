
import { Routes, Route } from "react-router-dom";

// ================================
// AUTH PAGES
// ================================
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";

// ================================
// COMMON COMPONENTS
// ================================
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HomeCategories from "./components/Categories";
import FeaturedProducts from "./components/FeaturedProducts";
import OfferBanner from "./components/OfferBanner";
import Testimonials from "./components/Testimonials";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import AdminCoupons from "./pages/AdminCoupons";

// ================================
// SHOP PAGES
// ================================
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Categories from "./pages/Categories";
import Wishlist from "./pages/Wishlist";
import MyOrders from "./pages/MyOrders";
import PaymentSuccess from "./pages/PaymentSuccess";

// ================================
// ADMIN PAGES
// ================================
import AdminDashboard from "./pages/AdminDashboard";
import AdminProducts from "./pages/AdminProducts";
import AdminUsers from "./pages/AdminUsers";
import AdminOrders from "./pages/AdminOrders";

// ================================
// HOME
// ================================

function Home() {
  return (
    <>
      <Hero />
      <HomeCategories />
      <FeaturedProducts />
      <OfferBanner />
      <Testimonials />
      <Newsletter />
    </>
  );
}

// ================================
// APP
// ================================

function App() {
  return (
    <>
      {/* =========================
          NAVBAR
      ========================= */}
      <Navbar />

      <Routes>

        {/* =========================
            HOME
        ========================= */}

        <Route
          path="/"
          element={<Home />}
        />

        {/* =========================
            SHOP
        ========================= */}

        <Route
          path="/shop"
          element={<Shop />}
        />
          <Route
  path="/admin/coupons"
  element={<AdminCoupons />}
/>
        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />

        <Route
          path="/categories"
          element={<Categories />}
        />

        {/* =========================
            CART
        ========================= */}

        <Route
          path="/cart"
          element={<Cart />}
        />

        <Route
          path="/wishlist"
          element={<Wishlist />}
        />

        {/* =========================
            CHECKOUT
        ========================= */}

        <Route
          path="/checkout"
          element={<Checkout />}
        />
       
        <Route
          path="/order-success"
          element={<OrderSuccess />}
        />

        <Route
          path="/payment-success"
          element={<PaymentSuccess />}
        />

        {/* =========================
            MY ORDERS
        ========================= */}

        <Route
          path="/my-orders"
          element={<MyOrders />}
        />

        {/* =========================
            AUTH
        ========================= */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        {/* =========================
            ADMIN
        ========================= */}

        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

        {/* DASHBOARD ALIAS */}

        <Route
          path="/dashboard"
          element={<AdminDashboard />}
        />

        <Route
          path="/admin/products"
          element={<AdminProducts />}
        />

        <Route
          path="/admin/orders"
          element={<AdminOrders />}
        />
<Route path="/profile" element={<Profile />} />
        <Route
          path="/admin/users"
          element={<AdminUsers />}
        />

      </Routes>

      {/* =========================
          FOOTER
      ========================= */}

      <Footer />
    </>
  );
}

export default App;
