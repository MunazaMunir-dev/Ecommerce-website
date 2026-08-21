import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const categories = [
  {
    name: "Women",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Men",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Shoes",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Accessories",
    image:
      "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=800&q=80",
  },
];

function Categories() {
  return (
    <section className="relative py-16 md:py-20 bg-[#fffdf8] dark:bg-[#101713] transition-colors duration-500">
      
      {/* Soft Background Decoration */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#d9eadf]/30 dark:bg-[#173f35]/20 blur-3xl rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-9">
          
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-7 h-px bg-[#173f35] dark:bg-[#d9eadf]" />

              <p className="text-[10px] uppercase tracking-[0.28em] font-semibold text-[#718078] dark:text-[#91a39a]">
                Explore
              </p>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-[42px] font-semibold tracking-[-0.035em] text-[#173f35] dark:text-white">
              Shop by Category
            </h2>

            <p className="mt-3 text-sm md:text-[15px] text-[#718078] dark:text-[#aebdb5]">
              Find pieces that fit your style.
            </p>
          </div>

          <Link
            to="/categories"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#173f35] dark:text-[#d9eadf] hover:opacity-70 transition"
          >
            View All Categories

            <ArrowUpRight
              size={16}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </Link>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          
          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/shop?category=${category.name}`}
              className="group relative h-[250px] sm:h-[290px] lg:h-[330px] overflow-hidden rounded-[24px] bg-[#e5dfd4] shadow-sm hover:shadow-xl transition-all duration-500"
            >
              
              {/* Image */}
              <img
                src={category.image}
                alt={category.name}
                loading="lazy"
                className="
                  w-full
                  h-full
                  object-cover
                  transition-transform
                  duration-700
                  group-hover:scale-[1.07]
                "
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#102c25]/85 via-[#173f35]/15 to-transparent opacity-90" />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-[#173f35]/0 group-hover:bg-[#173f35]/10 transition-colors duration-500" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                
                <div className="flex items-end justify-between gap-3">
                  
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.22em] font-semibold text-white/65 mb-1.5">
                      Collection
                    </p>

                    <h3 className="text-xl md:text-2xl font-semibold text-white tracking-tight">
                      {category.name}
                    </h3>
                  </div>

                  {/* Arrow */}
                  <div
                    className="
                      w-9
                      h-9
                      rounded-full
                      bg-white/15
                      backdrop-blur-md
                      border
                      border-white/25
                      flex
                      items-center
                      justify-center
                      text-white
                      shrink-0
                      group-hover:bg-white
                      group-hover:text-[#173f35]
                      transition-all
                      duration-300
                    "
                  >
                    <ArrowUpRight
                      size={16}
                      className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </div>

                </div>
              </div>

            </Link>
          ))}

        </div>
      </div>
    </section>
  );
}

export default Categories;