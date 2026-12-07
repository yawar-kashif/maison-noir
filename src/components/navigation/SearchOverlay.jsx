import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { setSearchOpen } from '../../features/ui/uiSlice';
import { useGetProductsQuery } from '../../services/api/productApi';
import { formatPrice } from '../../utils/formatters';
import LuxuryImage from '../common/LuxuryImage';

export default function SearchOverlay() {
  const dispatch = useDispatch();
  const isOpen = useSelector((state) => state.ui.searchOpen);
  const [query, setQuery] = useState('');

  const { data: results = [], isFetching } = useGetProductsQuery(
    { search: query },
    { skip: !isOpen }
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && isOpen) {
        dispatch(setSearchOpen(false));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, dispatch]);

  const close = () => {
    dispatch(setSearchOpen(false));
    setQuery('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={close}
          className="fixed inset-0 z-50 bg-[#111111]/60 flex items-start justify-center pt-16 sm:pt-24 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Search Maison Noir"
        >
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl bg-[#F5F2EB] text-[#171717] border border-[#171717]/15 shadow-2xl overflow-hidden"
          >
            <div className="px-6 py-5 border-b border-[#171717]/10 flex items-center gap-4">
              <Search className="w-5 h-5 text-[#77736D] shrink-0" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search coats, timepieces, leather goods, fragrances..."
                className="w-full bg-transparent text-base sm:text-lg focus:outline-none placeholder:text-[#77736D]"
              />
              <button
                type="button"
                onClick={close}
                aria-label="Close search"
                className="p-2 text-[#77736D] hover:text-[#171717] transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-6">
              {isFetching ? (
                <p className="text-sm text-[#77736D]">Searching archive...</p>
              ) : results.length === 0 ? (
                <div className="py-8 text-center">
                  <p className="font-serif text-2xl">No matching pieces</p>
                  <p className="text-sm text-[#77736D] mt-1">
                    Try searching for Cashmere, Silk, Watch, Chelsea, or Extrait.
                  </p>
                </div>
              ) : (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-xs tracking-[0.16em] uppercase text-[#77736D]">
                      {query ? `${results.length} Results` : 'Curated Highlights'}
                    </p>
                    <Link
                      to={`/shop${query ? `?search=${encodeURIComponent(query)}` : ''}`}
                      onClick={close}
                      className="inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase hover:text-[#B49A70] transition-colors"
                    >
                      <span>View All in Shop</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {results.slice(0, 6).map((item) => (
                      <Link
                        key={item.id}
                        to={`/product/${item.id}`}
                        onClick={close}
                        className="flex items-center gap-4 p-3 bg-white border border-[#171717]/8 hover:border-[#B49A70] transition-colors"
                      >
                        <div className="w-16 h-20 bg-[#EAE4D7] shrink-0 overflow-hidden">
                          <LuxuryImage
                            src={item.images?.[0]}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-[11px] tracking-[0.14em] uppercase text-[#77736D]">
                            {item.category}
                          </p>
                          <p className="font-serif text-base truncate mt-0.5">
                            {item.name}
                          </p>
                          <p className="text-xs font-medium tabular-nums mt-1">
                            {formatPrice(item.price)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
