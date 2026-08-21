import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-[#173f35] dark:bg-[#0b1713] text-white transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">

        {/* MAIN FOOTER */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">

          {/* BRAND */}
          <div>
            <Link to="/" className="inline-flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-xl bg-[#d9eadf] text-[#173f35] flex items-center justify-center font-black text-lg group-hover:scale-105 transition-transform">
                S
              </div>

              <h2 className="text-2xl font-black tracking-tight">
                ShopEase
              </h2>
            </Link>

            <p className="text-[#c5d4ce] mt-6 leading-7 max-w-sm">
              Discover quality products, modern styles and an effortless
              shopping experience — all in one place.
            </p>

            {/* SOCIAL */}
            <div className="flex items-center gap-3 mt-7">
              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-xs font-semibold hover:bg-[#d9eadf] hover:text-[#173f35] hover:border-[#d9eadf] transition-all duration-300"
              >
                IG
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-xs font-semibold hover:bg-[#d9eadf] hover:text-[#173f35] hover:border-[#d9eadf] transition-all duration-300"
              >
                FB
              </a>

              <a
                href="#"
                className="w-10 h-10 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-xs font-semibold hover:bg-[#d9eadf] hover:text-[#173f35] hover:border-[#d9eadf] transition-all duration-300"
              >
                X
              </a>
            </div>
          </div>

          {/* SHOP */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-[0.15em]">
              Shop
            </h3>

            <ul className="mt-6 space-y-4 text-[#c5d4ce]">
              <li>
                <Link
                  to="/shop"
                  className="hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  New Arrivals
                </Link>
              </li>

              <li>
                <Link
                  to="/shop?category=Women"
                  className="hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  Women
                </Link>
              </li>

              <li>
                <Link
                  to="/shop?category=Men"
                  className="hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  Men
                </Link>
              </li>

              <li>
                <Link
                  to="/shop?category=Shoes"
                  className="hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  Shoes
                </Link>
              </li>

              <li>
                <Link
                  to="/shop?category=Accessories"
                  className="hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  Accessories
                </Link>
              </li>
            </ul>
          </div>

          {/* COMPANY */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-[0.15em]">
              Company
            </h3>

            <ul className="mt-6 space-y-4 text-[#c5d4ce]">
              <li>
                <Link
                  to="/about"
                  className="hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  About Us
                </Link>
              </li>

              <li>
                <Link
                  to="/contact"
                  className="hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  Contact
                </Link>
              </li>

              <li>
                <Link
                  to="/careers"
                  className="hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  Careers
                </Link>
              </li>

              <li>
                <Link
                  to="/privacy"
                  className="hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  Privacy Policy
                </Link>
              </li>

              <li>
                <Link
                  to="/terms"
                  className="hover:text-white hover:translate-x-1 inline-block transition-all"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-[0.15em]">
              Contact Us
            </h3>

            <div className="mt-6 space-y-5 text-[#c5d4ce]">

              <div className="flex items-start gap-3">
                <span className="text-[#e59a7b]">●</span>
                <p>Lahore, Pakistan</p>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-[#e59a7b]">●</span>
                <a
                  href="mailto:hello@shopease.com"
                  className="hover:text-white transition"
                >
                  hello@shopease.com
                </a>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-[#e59a7b]">●</span>
                <a
                  href="tel:+923001234567"
                  className="hover:text-white transition"
                >
                  +92 300 1234567
                </a>
              </div>

            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-white/10 mt-14 pt-6 flex flex-col md:flex-row justify-between gap-4 text-sm text-[#9fb3aa]">

          <p>
            © 2026 ShopEase. All rights reserved.
          </p>

          <p>
            Designed & Developed with
            <span className="text-[#e59a7b] mx-1">
              ♥
            </span>
            by ShopEase
          </p>

        </div>
      </div>
    </footer>
  );
}

export default Footer;