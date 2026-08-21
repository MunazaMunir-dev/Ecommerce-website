import { Link } from "react-router-dom";
import products from "../data/products";

function Categories() {
  const categories = [
    ...new Set(products.map((product) => product.category)),
  ];

  return (
    <section className="py-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-14">
          <p className="text-sm uppercase tracking-[4px] text-gray-500">
            Shop By
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mt-3">
            Categories
          </h1>

          <p className="text-gray-500 mt-4">
            Explore our collection by category.
          </p>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {categories.map((category) => {

            const categoryProduct = products.find(
              (product) => product.category === category
            );

            return (
              <Link
                key={category}
                to={`/shop?category=${encodeURIComponent(category)}`}
                className="group relative h-80 rounded-3xl overflow-hidden bg-white"
              >

                {/* Image */}
                <img
                  src={categoryProduct?.image}
                  alt={category}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition" />

                {/* Text */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">

                  <h2 className="text-3xl font-bold">
                    {category}
                  </h2>

                  <p className="mt-3 text-sm">
                    Shop Now →
                  </p>

                </div>

              </Link>
            );

          })}

        </div>

      </div>
    </section>
  );
}

export default Categories;