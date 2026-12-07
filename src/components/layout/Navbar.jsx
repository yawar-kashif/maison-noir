import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { selectCartCount } from '../../features/cart/cartSlice';
import { selectWishlistIds } from '../../features/wishlist/wishlistSlice';
import {
  dismissAnnouncement,
  setCartDrawerOpen,
  setMobileMenuOpen,
  setSearchOpen,
} from '../../features/ui/uiSlice';

const NAV_LINKS = [
  { label: 'Shop', to: '/shop' },
  { label: 'Women', to: "/shop?category=Women's%20Fashion" },
  { label: 'Men', to: "/shop?category=Men's%20Fashion" },
  { label: 'Watches', to: '/shop?category=Watches' },
  { label: 'Atelier', to: '/about' },
];

export default function Navbar() {
  const dispatch = useDispatch();
  const cartCount = useSelector(selectCartCount);
  const wishlistCount = useSelector(selectWishlistIds).length;
  const announcementVisible = useSelector((state) => state.ui.announcementVisible);
  const mobileMenuOpen = useSelector((state) => state.ui.mobileMenuOpen);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-30 w-full">
      {/* Slim Dismissible Announcement Bar (<= 36px) */}
      <AnimatePresence>
        {announcementVisible && (
          <motion.div
            initial={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="bg-[#111111] text-[#F5F2EB] overflow-hidden"
          >
            <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-8 flex items-center justify-between text-[11px] tracking-[0.16em] uppercase">
              <span className="hidden sm:inline text-[#B49A70]">
                Autumn — Winter Collection
              </span>
              <p className="mx-auto sm:mx-0 truncate">
                Complimentary insured courier delivery on orders above $500
              </p>
              <button
                type="button"
                onClick={() => dispatch(dismissAnnouncement())}
                aria-label="Close announcement"
                className="text-[#9E978E] hover:text-[#F5F2EB] p-1 shrink-0 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main 3-Zone Navigation Bar */}
      <div
        className={`border-b transition-colors duration-300 ${
          scrolled
            ? 'bg-[#F5F2EB]/95 border-[#171717]/12'
            : 'bg-[#F5F2EB]/90 border-[#171717]/8'
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-4 lg:gap-8">
          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => dispatch(setMobileMenuOpen(true))}
            aria-label="Open navigation menu"
            className="lg:hidden p-2 -ml-2 text-[#171717] hover:text-[#B49A70] transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="font-serif text-xl sm:text-2xl tracking-[0.22em] uppercase text-[#171717] whitespace-nowrap shrink-0"
          >
            MAISON NOIR
          </Link>

          {/* Zone 2: 5 Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-8 text-[13px] tracking-[0.12em] uppercase text-[#4B4843]"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.label}
                to={link.to}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#171717] after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#171717] after:transition-transform after:duration-200 hover:after:scale-x-100 ${
                    isActive ? 'text-[#171717] font-medium' : ''
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Essential Retail Affordances */}
          <div className="flex items-center gap-1 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => dispatch(setSearchOpen(true))}
              aria-label="Search boutique"
              className="p-2 text-[#171717] hover:text-[#B49A70] transition-colors min-w-[40px] min-h-[40px] flex items-center justify-center"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlistCount})`}
              className="hidden sm:flex items-center gap-1 p-2 text-[#171717] hover:text-[#B49A70] transition-colors min-w-[40px] min-h-[40px] justify-center"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
              {wishlistCount > 0 && (
                <span className="text-[11px] tabular-nums text-[#77736D]">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              to="/account"
              aria-label="Client account"
              className="hidden sm:flex p-2 text-[#171717] hover:text-[#B49A70] transition-colors min-w-[40px] min-h-[40px] items-center justify-center"
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </Link>

            <button
              type="button"
              onClick={() => dispatch(setCartDrawerOpen(true))}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className="inline-flex items-center gap-2 pl-2 pr-1 py-2 text-[#171717] hover:text-[#B49A70] transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
              <span className="text-xs tracking-[0.12em] uppercase tabular-nums">
                Bag ({cartCount})
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-[#111111]/45 lg:hidden"
            onClick={() => dispatch(setMobileMenuOpen(false))}
          >
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-[min(360px,86vw)] h-full bg-[#F5F2EB] text-[#171717] p-6 flex flex-col justify-between overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#171717]/10">
                  <span className="font-serif text-xl tracking-[0.2em] uppercase">
                    MAISON NOIR
                  </span>
                  <button
                    type="button"
                    onClick={() => dispatch(setMobileMenuOpen(false))}
                    aria-label="Close navigation menu"
                    className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1">
                  {[
                    { label: 'Home', to: '/' },
                    { label: 'All Collections', to: '/shop' },
                    { label: "Women's Fashion", to: "/shop?category=Women's%20Fashion" },
                    { label: "Men's Fashion", to: "/shop?category=Men's%20Fashion" },
                    { label: 'Watches', to: '/shop?category=Watches' },
                    { label: 'Accessories', to: '/shop?category=Accessories' },
                    { label: 'Footwear', to: '/shop?category=Footwear' },
                    { label: 'Fragrances', to: '/shop?category=Fragrances' },
                    { label: 'Lifestyle', to: '/shop?category=Lifestyle' },
                  ].map((item) => (
                    <Link
                      key={item.label}
                      to={item.to}
                      onClick={() => dispatch(setMobileMenuOpen(false))}
                      className="py-3 text-base font-serif tracking-wide border-b border-[#171717]/8 hover:text-[#B49A70] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="pt-8 mt-6 border-t border-[#171717]/10 space-y-3 text-xs tracking-[0.14em] uppercase">
                <Link
                  to="/account"
                  onClick={() => dispatch(setMobileMenuOpen(false))}
                  className="block py-2 text-[#171717]"
                >
                  Client Account
                </Link>
                <Link
                  to="/wishlist"
                  onClick={() => dispatch(setMobileMenuOpen(false))}
                  className="block py-2 text-[#171717]"
                >
                  Saved Wishlist ({wishlistCount})
                </Link>
                <Link
                  to="/contact"
                  onClick={() => dispatch(setMobileMenuOpen(false))}
                  className="block py-2 text-[#77736D]"
                >
                  Concierge & Salons
                </Link>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
