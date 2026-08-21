import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

function OfferBanner() {
  return (
    <section className="relative py-16 md:py-20 bg-[#fffdf8] dark:bg-[#101713] transition-colors duration-500">
      
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* MAIN BANNER */}

        <div className="
          relative
          overflow-hidden
          rounded-[28px]
          bg-[#173f35]
          text-white
          shadow-[0_25px_70px_rgba(23,63,53,0.14)]
        ">

          {/* Soft decoration */}

          <div className="
            absolute
            -top-32
            -right-32
            w-[350px]
            h-[350px]
            rounded-full
            bg-[#d9eadf]/10
            blur-3xl
            pointer-events-none
          " />

          <div className="
            absolute
            -bottom-40
            left-1/3
            w-[300px]
            h-[300px]
            rounded-full
            bg-[#8a6f52]/10
            blur-3xl
            pointer-events-none
          " />

          <div className="relative grid md:grid-cols-[1.05fr_0.95fr] items-center">

            {/* ================= LEFT ================= */}

            <div className="px-7 py-12 sm:px-10 md:px-12 lg:px-16">

              {/* Label */}

              <div className="
                inline-flex
                items-center
                gap-2
                px-3
                py-1.5
                rounded-full
                bg-white/10
                border
                border-white/10
                backdrop-blur-sm
              ">

                <Sparkles size={12} className="text-[#d9eadf]" />

                <span className="
                  text-[9px]
                  uppercase
                  tracking-[0.22em]
                  font-semibold
                  text-white/75
                ">
                  Limited Time
                </span>

              </div>

              {/* Heading */}

              <h2 className="
                mt-6
                text-[42px]
                sm:text-[52px]
                md:text-[58px]
                lg:text-[64px]
                font-semibold
                leading-[0.95]
                tracking-[-0.045em]
              ">

                Up to

                <span className="
                  block
                  mt-2
                  font-serif
                  italic
                  font-normal
                  text-[#d9eadf]
                ">
                  50% off.
                </span>

              </h2>

              {/* Description */}

              <p className="
                mt-6
                max-w-[430px]
                text-sm
                md:text-[15px]
                leading-6
                text-white/60
              ">
                Discover special prices on selected fashion,
                shoes and accessories. Your favorites won't
                stay forever.
              </p>

              {/* Button */}

              <div className="mt-8">

                <Link
                  to="/shop?sale=true"
                  className="
                    group
                    inline-flex
                    items-center
                    gap-3
                    bg-[#fffdf8]
                    text-[#173f35]
                    px-6
                    py-3.5
                    rounded-full
                    text-sm
                    font-semibold
                    hover:-translate-y-0.5
                    hover:bg-[#d9eadf]
                    hover:shadow-lg
                    transition-all
                    duration-300
                  "
                >
                  Shop Sale

                  <ArrowRight
                    size={16}
                    className="
                      transition-transform
                      duration-300
                      group-hover:translate-x-1
                    "
                  />
                </Link>

              </div>

            </div>

            {/* ================= RIGHT IMAGE ================= */}

            <div className="
              relative
              h-[280px]
              md:h-[350px]
              overflow-hidden
            ">

              <img
                src="https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=1000&q=85"
                alt="ShopEase sale collection"
                loading="lazy"
                className="
                  w-full
                  h-full
                  object-cover
                  transition-transform
                  duration-700
                  hover:scale-[1.05]
                "
              />

              {/* Image gradient */}

              <div className="
                absolute
                inset-0
                bg-gradient-to-r
                from-[#173f35]
                via-[#173f35]/35
                to-transparent
              " />

              {/* Bottom gradient for mobile */}

              <div className="
                absolute
                inset-0
                bg-gradient-to-t
                from-[#173f35]/30
                to-transparent
                md:hidden
              " />

              {/* ================= DISCOUNT CARD ================= */}

              <div className="
                absolute
                top-5
                right-5
                sm:top-7
                sm:right-7
                w-[76px]
                h-[76px]
                rounded-full
                bg-[#fffdf8]/95
                backdrop-blur-md
                text-[#173f35]
                flex
                flex-col
                items-center
                justify-center
                shadow-xl
                border
                border-white/70
              ">

                <span className="
                  text-[8px]
                  uppercase
                  tracking-[0.16em]
                  font-semibold
                  text-[#718078]
                ">
                  Save
                </span>

                <span className="
                  text-[22px]
                  font-bold
                  leading-none
                  mt-0.5
                ">
                  50%
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default OfferBanner;