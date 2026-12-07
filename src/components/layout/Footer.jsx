import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-[#111111] text-[#F5F2EB] border-t border-[#26231F]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to="/"
              className="inline-block font-serif text-2xl tracking-[0.24em] uppercase text-[#F5F2EB]"
            >
              MAISON NOIR
            </Link>
            <p className="text-sm text-[#9E978E] leading-relaxed max-w-sm">
              A contemporary luxury house uniting architectural tailoring,
              independent Swiss horology, Italian leatherwork, and botanical
              extrait perfumery.
            </p>
            <p className="text-xs tracking-[0.16em] uppercase text-[#B49A70]">
              Paris · Milan · Geneva · Tokyo
            </p>
          </div>

          {/* Boutique Categories */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs tracking-[0.2em] uppercase text-[#B49A70] font-sans font-medium">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D6D0C6]">
              <li>
                <Link to="/shop?category=Women's%20Fashion" className="hover:text-[#B49A70] transition-colors">
                  Women&apos;s Fashion
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Men's%20Fashion" className="hover:text-[#B49A70] transition-colors">
                  Men&apos;s Fashion
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Watches" className="hover:text-[#B49A70] transition-colors">
                  Horology
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Accessories" className="hover:text-[#B49A70] transition-colors">
                  Leather Goods &amp; Footwear
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Fragrances" className="hover:text-[#B49A70] transition-colors">
                  Fragrances &amp; Lifestyle
                </Link>
              </li>
            </ul>
          </div>

          {/* Client Services */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs tracking-[0.2em] uppercase text-[#B49A70] font-sans font-medium">
              Client Services
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D6D0C6]">
              <li>
                <Link to="/about" className="hover:text-[#B49A70] transition-colors">
                  The Maison
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#B49A70] transition-colors">
                  Private Concierge
                </Link>
              </li>
              <li>
                <Link to="/shipping-returns" className="hover:text-[#B49A70] transition-colors">
                  Shipping &amp; Returns
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[#B49A70] transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link to="/account" className="hover:text-[#B49A70] transition-colors">
                  Client Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Account & Legal */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs tracking-[0.2em] uppercase text-[#B49A70] font-sans font-medium">
              Legal &amp; Access
            </h3>
            <ul className="space-y-2.5 text-sm text-[#D6D0C6]">
              <li>
                <Link to="/login" className="hover:text-[#B49A70] transition-colors">
                  Sign In
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-[#B49A70] transition-colors">
                  Create Account
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="hover:text-[#B49A70] transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-[#B49A70] transition-colors">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-[#26231F] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8C867D]">
          <p>&copy; {new Date().getFullYear()} Maison Noir. All rights reserved.</p>
          <p>Atelier Flagship · 24 Rue Saint-Honoré, 75001 Paris</p>
        </div>
      </div>
    </footer>
  );
}
