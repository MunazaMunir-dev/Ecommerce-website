import { Check, Quote, Star } from "lucide-react";

const reviews = [
  {
    name: "Sarah Khan",
    role: "Verified Customer",
    review:
      "Amazing shopping experience! The quality was excellent and my order arrived quickly.",
    rating: 5,
  },
  {
    name: "Ali Ahmed",
    role: "Verified Customer",
    review:
      "I absolutely loved the products. Everything looked exactly like the pictures.",
    rating: 5,
  },
  {
    name: "Emma Wilson",
    role: "Verified Customer",
    review:
      "Great quality, beautiful packaging and very fast delivery. Definitely ordering again!",
    rating: 5,
  },
];

function Testimonials() {
  return (
    <section className="relative py-16 md:py-20 bg-[#fffdf8] dark:bg-[#101713] transition-colors duration-500">

      {/* Background decoration */}

      <div className="
        absolute
        -top-20
        right-0
        w-72
        h-72
        rounded-full
        bg-[#d9eadf]/20
        dark:bg-[#173f35]/20
        blur-3xl
        pointer-events-none
      " />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">

        {/* ================= HEADER ================= */}

        <div className="max-w-2xl mb-11">

          <div className="flex items-center gap-3 mb-3">

            <span className="w-7 h-px bg-[#173f35] dark:bg-[#d9eadf]" />

            <p className="
              text-[9px]
              uppercase
              tracking-[0.28em]
              font-semibold
              text-[#718078]
              dark:text-[#91a39a]
            ">
              Customer Reviews
            </p>

          </div>

          <h2 className="
            text-3xl
            md:text-4xl
            lg:text-[42px]
            font-semibold
            tracking-[-0.04em]
            leading-tight
            text-[#173f35]
            dark:text-white
          ">
            Loved by our customers.
          </h2>

          <p className="
            mt-4
            text-sm
            md:text-[15px]
            leading-7
            text-[#718078]
            dark:text-[#aebdb5]
          ">
            Honest feedback from customers who have experienced
            the ShopEase difference.
          </p>

        </div>

        {/* ================= REVIEWS ================= */}

        <div className="grid md:grid-cols-3 gap-5">

          {reviews.map((review) => (
            <article
              key={review.name}
              className="
                group
                relative
                bg-[#f7f4ed]
                dark:bg-[#151d18]
                border
                border-[#e8e3d8]
                dark:border-[#29362f]
                rounded-[24px]
                p-6
                md:p-7
                hover:-translate-y-1
                hover:shadow-[0_20px_50px_rgba(23,63,53,0.08)]
                transition-all
                duration-400
              "
            >

              {/* Quote icon */}

              <div className="
                absolute
                top-6
                right-6
                w-9
                h-9
                rounded-full
                bg-[#d9eadf]
                dark:bg-[#20362c]
                text-[#173f35]
                dark:text-[#d9eadf]
                flex
                items-center
                justify-center
              ">
                <Quote size={16} />
              </div>

              {/* Stars */}

              <div className="flex items-center gap-1">

                {Array.from({ length: review.rating }).map(
                  (_, index) => (
                    <Star
                      key={index}
                      size={13}
                      fill="currentColor"
                      className="text-[#c79a45]"
                    />
                  )
                )}

                <span className="
                  ml-2
                  text-[10px]
                  font-medium
                  text-[#8a9690]
                ">
                  {review.rating}.0
                </span>

              </div>

              {/* Review */}

              <p className="
                mt-6
                pr-4
                text-[14px]
                md:text-[15px]
                leading-7
                text-[#53635b]
                dark:text-[#c0cbc5]
              ">
                “{review.review}”
              </p>

              {/* Customer */}

              <div className="
                mt-7
                pt-5
                border-t
                border-[#dedbd2]
                dark:border-[#29362f]
                flex
                items-center
                gap-3
              ">

                {/* Avatar */}

                <div className="
                  w-10
                  h-10
                  rounded-full
                  bg-[#173f35]
                  dark:bg-[#d9eadf]
                  text-white
                  dark:text-[#173f35]
                  flex
                  items-center
                  justify-center
                  text-sm
                  font-bold
                ">
                  {review.name.charAt(0)}
                </div>

                {/* Info */}

                <div>

                  <h3 className="
                    text-sm
                    font-semibold
                    text-[#173f35]
                    dark:text-white
                  ">
                    {review.name}
                  </h3>

                  <p className="
                    mt-0.5
                    text-[10px]
                    uppercase
                    tracking-[0.12em]
                    text-[#8a9690]
                  ">
                    {review.role}
                  </p>

                </div>

                {/* Verified */}

                <div className="
                  ml-auto
                  w-6
                  h-6
                  rounded-full
                  bg-[#d9eadf]
                  dark:bg-[#20362c]
                  text-[#173f35]
                  dark:text-[#d9eadf]
                  flex
                  items-center
                  justify-center
                ">
                  <Check size={13} strokeWidth={2.5} />
                </div>

              </div>

            </article>
          ))}

        </div>

        {/* ================= TRUST ================= */}

        <div className="
          mt-10
          flex
          flex-col
          sm:flex-row
          items-center
          justify-center
          gap-3
          text-center
        ">

          <div className="flex -space-x-2">

            {["S", "A", "E", "M"].map((letter, index) => (
              <div
                key={index}
                className="
                  w-8
                  h-8
                  rounded-full
                  border-2
                  border-[#fffdf8]
                  dark:border-[#101713]
                  bg-[#173f35]
                  text-white
                  flex
                  items-center
                  justify-center
                  text-[10px]
                  font-bold
                "
              >
                {letter}
              </div>
            ))}

          </div>

          <p className="
            text-sm
            text-[#718078]
            dark:text-[#91a39a]
          ">
            Trusted by{" "}
            <span className="
              font-semibold
              text-[#173f35]
              dark:text-white
            ">
              5,000+ happy customers
            </span>
          </p>

        </div>

      </div>
    </section>
  );
}

export default Testimonials;