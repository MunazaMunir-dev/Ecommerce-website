import { ArrowRight, Mail } from "lucide-react";

function Newsletter() {
  return (
    <section className="relative py-16 md:py-20 bg-[#fffdf8] dark:bg-[#101713] transition-colors duration-500">

      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* ================= MAIN CARD ================= */}

        <div className="
          relative
          overflow-hidden
          rounded-[28px]
          bg-[#173f35]
          text-white
          shadow-[0_25px_70px_rgba(23,63,53,0.12)]
        ">

          {/* Decorative circles */}

          <div className="
            absolute
            -top-32
            -right-24
            w-[360px]
            h-[360px]
            rounded-full
            bg-[#d9eadf]/10
            blur-3xl
            pointer-events-none
          " />

          <div className="
            absolute
            -bottom-36
            -left-28
            w-[330px]
            h-[330px]
            rounded-full
            bg-[#8a6f52]/10
            blur-3xl
            pointer-events-none
          " />

          {/* Small decorative line */}

          <div className="
            absolute
            top-0
            left-1/2
            -translate-x-1/2
            w-32
            h-px
            bg-gradient-to-r
            from-transparent
            via-[#d9eadf]/40
            to-transparent
          " />

          <div className="
            relative
            z-10
            max-w-3xl
            mx-auto
            px-6
            py-14
            sm:px-10
            md:px-12
            md:py-16
            text-center
          ">

            {/* ================= LABEL ================= */}

            <div className="flex items-center justify-center gap-3">

              <span className="w-7 h-px bg-[#d9eadf]/60" />

              <p className="
                text-[9px]
                uppercase
                tracking-[0.28em]
                font-semibold
                text-[#d9eadf]
              ">
                Stay Updated
              </p>

              <span className="w-7 h-px bg-[#d9eadf]/60" />

            </div>

            {/* ================= HEADING ================= */}

            <h2 className="
              mt-5
              text-[34px]
              sm:text-4xl
              md:text-[48px]
              font-semibold
              tracking-[-0.04em]
              leading-tight
              text-white
            ">
              Get the latest from

              <span className="
                block
                mt-1
                font-serif
                italic
                font-normal
                text-[#d9eadf]
              ">
                ShopEase.
              </span>
            </h2>

            {/* ================= DESCRIPTION ================= */}

            <p className="
              mt-5
              max-w-xl
              mx-auto
              text-sm
              md:text-[15px]
              leading-7
              text-white/60
            ">
              Subscribe for new arrivals, exclusive offers and
              special discounts delivered straight to your inbox.
            </p>

            {/* ================= FORM ================= */}

            <form className="mt-8 max-w-xl mx-auto">

              <div className="
                flex
                flex-col
                sm:flex-row
                gap-2
                p-2
                rounded-2xl
                bg-white/10
                border
                border-white/10
                backdrop-blur-md
              ">

                {/* Email */}

                <div className="
                  flex
                  items-center
                  gap-3
                  flex-1
                  px-4
                  h-12
                  rounded-xl
                  bg-white
                ">

                  <Mail
                    size={17}
                    className="text-[#8a9690] shrink-0"
                  />

                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    className="
                      w-full
                      bg-transparent
                      outline-none
                      text-sm
                      text-[#173f35]
                      placeholder:text-[#9aa39e]
                    "
                  />

                </div>

                {/* Button */}

                <button
                  type="submit"
                  className="
                    group
                    h-12
                    px-6
                    rounded-xl
                    bg-[#d9eadf]
                    text-[#173f35]
                    text-sm
                    font-semibold
                    flex
                    items-center
                    justify-center
                    gap-2
                    hover:bg-white
                    hover:-translate-y-0.5
                    hover:shadow-lg
                    transition-all
                    duration-300
                  "
                >
                  Subscribe

                  <ArrowRight
                    size={16}
                    className="
                      group-hover:translate-x-1
                      transition-transform
                    "
                  />
                </button>

              </div>

            </form>

            {/* ================= PRIVACY ================= */}

            <p className="
              mt-5
              text-[10px]
              sm:text-xs
              text-white/40
            ">
              No spam. Just useful updates. Unsubscribe anytime.
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Newsletter;