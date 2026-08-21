import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const result = await login(formData.email, formData.password);

      if (!result.success) {
        setError(result.message || "Login failed");
        return;
      }

      navigate("/");
    } catch (error) {
      console.error("Login Error:", error);
      setError(
        "Unable to connect to server. Make sure backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f1e8] dark:bg-[#101713] flex items-center justify-center px-5 py-16 transition-colors duration-500">

      {/* Background Decorations */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#dce8df] dark:bg-[#1c3027] rounded-full blur-3xl opacity-60" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#eadfce] dark:bg-[#1c2922] rounded-full blur-3xl opacity-60" />

      <div className="relative w-full max-w-5xl grid lg:grid-cols-2 bg-[#fffdf8] dark:bg-[#151d18] rounded-[2rem] overflow-hidden shadow-[0_25px_80px_rgba(23,63,53,0.12)] border border-[#e5e0d6] dark:border-[#28372f]">

        {/* LEFT SIDE */}
        <div className="hidden lg:flex relative bg-[#173f35] text-white p-12 flex-col justify-between overflow-hidden">

          {/* Decorative circles */}
          <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#d9eadf]/10 blur-2xl" />
          <div className="absolute -bottom-32 -left-24 w-80 h-80 rounded-full bg-[#c9ad8b]/10 blur-3xl" />

          <div className="relative z-10">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#d9eadf] text-[#173f35] flex items-center justify-center font-black text-xl">
                S
              </div>

              <div>
                <p className="font-black text-xl tracking-tight">
                  ShopEase
                </p>
                <p className="text-[10px] text-white/60 -mt-0.5">
                  Curated for you
                </p>
              </div>
            </Link>
          </div>

          <div className="relative z-10">
            <p className="text-xs uppercase tracking-[0.25em] text-[#c9d8d0] mb-5">
              Welcome back
            </p>

            <h2 className="text-5xl font-semibold leading-tight tracking-tight">
              Your style,
              <br />
              <span className="font-serif italic font-normal text-[#d9c3a8]">
                your way.
              </span>
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/65">
              Sign in to discover your saved products, wishlist,
              orders and everything you've curated for yourself.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-8 text-xs text-white/50">
            <span>10K+ Products</span>
            <span>•</span>
            <span>5K+ Customers</span>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="p-7 sm:p-10 md:p-12 lg:p-14">

          {/* Mobile Logo */}
          <div className="lg:hidden flex justify-center mb-9">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#173f35] text-white flex items-center justify-center font-black text-xl">
                S
              </div>

              <div>
                <p className="font-black text-xl text-[#173f35] dark:text-[#edf4ef]">
                  ShopEase
                </p>
                <p className="text-[10px] text-[#7b8982]">
                  Curated for you
                </p>
              </div>
            </Link>
          </div>

          {/* Heading */}
          <div className="mb-9">
            <p className="text-[11px] uppercase tracking-[0.25em] font-semibold text-[#71857b] dark:text-[#91a39a]">
              Account Login
            </p>

            <h1 className="mt-3 text-4xl sm:text-5xl font-semibold tracking-tight text-[#173f35] dark:text-[#edf4ef]">
              Welcome
              <span className="font-serif italic font-normal text-[#8a6f52]">
                {" "}back.
              </span>
            </h1>

            <p className="mt-3 text-sm leading-6 text-[#718078] dark:text-[#aebdb5]">
              Login to continue your ShopEase journey.
            </p>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-6 px-4 py-3 rounded-xl bg-red-50 border border-red-100 text-red-600 text-sm">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#53655e] dark:text-[#aebdb5] mb-2.5">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                required
                className="
                  w-full
                  h-13
                  bg-[#f8f6f1]
                  dark:bg-[#101713]
                  border
                  border-[#dedbd2]
                  dark:border-[#304139]
                  rounded-xl
                  px-4
                  text-sm
                  text-[#173f35]
                  dark:text-white
                  placeholder-[#9aa59f]
                  outline-none
                  focus:border-[#173f35]
                  dark:focus:border-[#d9eadf]
                  focus:ring-4
                  focus:ring-[#173f35]/5
                  transition
                "
              />
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[#53655e] dark:text-[#aebdb5]">
                  Password
                </label>

                <button
                  type="button"
                  className="text-xs font-semibold text-[#173f35] dark:text-[#d9eadf] hover:underline"
                >
                  Forgot password?
                </button>
              </div>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
                className="
                  w-full
                  h-13
                  bg-[#f8f6f1]
                  dark:bg-[#101713]
                  border
                  border-[#dedbd2]
                  dark:border-[#304139]
                  rounded-xl
                  px-4
                  text-sm
                  text-[#173f35]
                  dark:text-white
                  placeholder-[#9aa59f]
                  outline-none
                  focus:border-[#173f35]
                  dark:focus:border-[#d9eadf]
                  focus:ring-4
                  focus:ring-[#173f35]/5
                  transition
                "
              />
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="
                group
                w-full
                h-13
                mt-3
                rounded-full
                bg-[#173f35]
                text-white
                font-semibold
                text-sm
                flex
                items-center
                justify-center
                gap-3
                shadow-lg
                shadow-[#173f35]/15
                hover:bg-[#102f28]
                hover:-translate-y-0.5
                hover:shadow-xl
                disabled:opacity-60
                disabled:cursor-not-allowed
                transition-all
                duration-300
              "
            >
              {loading ? (
                "Logging in..."
              ) : (
                <>
                  Login to ShopEase
                  <span className="text-lg group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-8">
            <div className="h-px flex-1 bg-[#e5e0d6] dark:bg-[#304139]" />
            <span className="text-[10px] uppercase tracking-wider text-[#9aa59f]">
              New here?
            </span>
            <div className="h-px flex-1 bg-[#e5e0d6] dark:bg-[#304139]" />
          </div>

          {/* Signup */}
          <Link
            to="/signup"
            className="
              w-full
              h-12
              rounded-full
              border
              border-[#b9c7bf]
              dark:border-[#40544a]
              flex
              items-center
              justify-center
              text-sm
              font-semibold
              text-[#173f35]
              dark:text-[#edf4ef]
              hover:bg-[#f3f0e8]
              dark:hover:bg-[#1b2721]
              transition
            "
          >
            Create New Account
          </Link>

          {/* Bottom text */}
          <p className="text-center text-[11px] text-[#9aa59f] mt-7">
            By continuing, you agree to our terms and privacy policy.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;