import { Link } from "react-router-dom";
import { ArrowRight, Star, Sparkles } from "lucide-react";

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#f7f4ed] dark:bg-[#101713] text-[#173f35] dark:text-[#edf4ef] transition-colors duration-500">

      {/* Background Decorations */}
      <div className="absolute -top-40 -right-32 w-[480px] h-[480px] rounded-full bg-[#dce8df] dark:bg-[#1c3027] blur-3xl opacity-70" />

      <div className="absolute -bottom-48 -left-40 w-[480px] h-[480px] rounded-full bg-[#eadfce] dark:bg-[#1c2922] blur-3xl opacity-60" />

      <div className="absolute top-1/2 left-1/2 w-[300px] h-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d9eadf]/30 blur-3xl" />

      {/* Main Container */}
      <div className="relative max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 py-14 md:py-18 lg:py-20">

        <div className="grid lg:grid-cols-[1fr_0.9fr] gap-14 xl:gap-20 items-center">

          {/* ================= LEFT CONTENT ================= */}

          <div className="max-w-xl lg:pl-6 xl:pl-10">

            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2.5 mb-7 px-3.5 py-2 rounded-full bg-white/70 dark:bg-[#18231e] border border-[#d8e1da] dark:border-[#304139]">

              <Sparkles
                size={13}
                className="text-[#8a6f52]"
              />

              <span className="text-[10px] uppercase tracking-[0.22em] font-semibold text-[#587067] dark:text-[#a9beb4]">
                New Collection · 2026
              </span>
            </div>

            {/* Heading */}
            <h1 className="text-[46px] sm:text-[54px] md:text-[62px] lg:text-[64px] font-semibold leading-[1.05] tracking-[-0.045em]">

              <span className="block">
                Pieces made for
              </span>

              <span className="block mt-2 font-serif italic font-normal text-[#8a6f52] dark:text-[#c9ad8b]">
                your everyday.
              </span>

            </h1>

            {/* Description */}
            <p className="mt-7 max-w-[490px] text-[15px] md:text-base leading-7 text-[#64746d] dark:text-[#aebdb5]">
              Discover thoughtfully selected pieces designed to bring
              effortless style, comfort and confidence into your everyday life.
            </p>

            {/* Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-3">

              {/* Primary Button */}
              <Link
                to="/shop"
                className="
                  group
                  inline-flex
                  items-center
                  justify-center
                  gap-3
                  bg-[#173f35]
                  dark:bg-[#d9eadf]
                  text-white
                  dark:text-[#173f35]
                  px-7
                  py-3.5
                  rounded-full
                  text-sm
                  font-semibold
                  shadow-lg
                  shadow-[#173f35]/10
                  hover:-translate-y-0.5
                  hover:shadow-xl
                  transition-all
                  duration-300
                "
              >
                Shop Collection

                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              {/* Secondary Button */}
              <Link
                to="/categories"
                className="
                  inline-flex
                  items-center
                  justify-center
                  px-6
                  py-3.5
                  rounded-full
                  border
                  border-[#b9c7bf]
                  dark:border-[#40544a]
                  text-[#173f35]
                  dark:text-[#edf4ef]
                  text-sm
                  font-semibold
                  bg-white/40
                  hover:bg-white/80
                  dark:hover:bg-[#18241e]
                  transition-all
                  duration-300
                "
              >
                Explore Categories
              </Link>

            </div>

            {/* ================= STATS ================= */}

            <div className="mt-11 pt-7 border-t border-[#d5d5ca] dark:border-[#304139]">

              <div className="grid grid-cols-3 gap-6">

                <div>
                  <p className="text-2xl md:text-3xl font-semibold text-[#173f35] dark:text-[#edf4ef]">
                    10K+
                  </p>

                  <p className="mt-1.5 text-xs text-[#7b8982] dark:text-[#91a39a]">
                    Products
                  </p>
                </div>

                <div>
                  <p className="text-2xl md:text-3xl font-semibold text-[#173f35] dark:text-[#edf4ef]">
                    5K+
                  </p>

                  <p className="mt-1.5 text-xs text-[#7b8982] dark:text-[#91a39a]">
                    Happy Customers
                  </p>
                </div>

                <div>
                  <p className="text-2xl md:text-3xl font-semibold text-[#173f35] dark:text-[#edf4ef]">
                    4.9
                  </p>

                  <p className="mt-1.5 text-xs text-[#7b8982] dark:text-[#91a39a]">
                    Customer Rating
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* ================= RIGHT IMAGE ================= */}

          <div className="relative lg:justify-self-end w-full max-w-[500px]">

            {/* Image Container */}
            <div
              className="
                relative
                overflow-hidden
                rounded-[32px]
                bg-[#e5dfd4]
                shadow-[0_30px_80px_rgba(23,63,53,0.15)]
              "
            >

              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=85"
                alt="ShopEase new collection"
                className="
                  w-full
                  h-[400px]
                  sm:h-[460px]
                  lg:h-[510px]
                  object-cover
                  transition-transform
                  duration-700
                  hover:scale-[1.035]
                "
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#173f35]/30 via-transparent to-transparent" />

            </div>

            {/* ================= NEW ARRIVALS ================= */}

            <div
              className="
                absolute
                bottom-6
                left-6
                bg-[#fffdf8]/95
                dark:bg-[#111a15]/95
                backdrop-blur-xl
                px-5
                py-4
                rounded-2xl
                shadow-xl
                border
                border-white/70
                dark:border-[#304139]
              "
            >

              <p className="text-[10px] uppercase tracking-[0.18em] text-[#7b8982] dark:text-[#91a39a]">
                New Arrivals
              </p>

              <div className="flex items-center gap-2.5 mt-1">

                <p className="text-lg font-semibold text-[#173f35] dark:text-[#edf4ef]">
                  From PKR 4,999
                </p>

                <span className="px-2 py-1 rounded-full bg-[#d9eadf] text-[#173f35] text-[9px] font-bold">
                  NEW
                </span>

              </div>

            </div>

            {/* ================= RATING CARD ================= */}

            <div
              className="
                absolute
                top-6
                right-6
                bg-[#fffdf8]/95
                dark:bg-[#111a15]/95
                backdrop-blur-xl
                px-4
                py-3
                rounded-2xl
                shadow-xl
                border
                border-white/70
                dark:border-[#304139]
              "
            >

              <div className="flex items-center gap-2">

                <Star
                  size={15}
                  fill="#c79a45"
                  className="text-[#c79a45]"
                />

                <span className="font-semibold text-sm text-[#173f35] dark:text-[#edf4ef]">
                  4.9
                </span>

              </div>

              <p className="text-[10px] text-[#7b8982] dark:text-[#91a39a] mt-0.5">
                Trusted by customers
              </p>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Hero;