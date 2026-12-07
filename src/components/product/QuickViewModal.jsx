import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, X } from 'lucide-react';
import { useGetProductByIdQuery } from '../../services/api/productApi';
import { addToCart } from '../../features/cart/cartSlice';
import { selectWishlistIds, toggleWishlist } from '../../features/wishlist/wishlistSlice';
import {
  addToast,
  setCartDrawerOpen,
  setQuickViewProductId,
} from '../../features/ui/uiSlice';
import { formatPrice } from '../../utils/formatters';
import LuxuryImage from '../common/LuxuryImage';

export default function QuickViewModal() {
  const dispatch = useDispatch();
  const productId = useSelector((state) => state.ui.quickViewProductId);
  const wishlistIds = useSelector(selectWishlistIds);

  const { data: product } = useGetProductByIdQuery(productId, {
    skip: !productId,
  });

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes?.[0] || '');
      setSelectedColor(product.colors?.[0]?.name || '');
    }
  }, [product]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && productId) {
        dispatch(setQuickViewProductId(null));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [productId, dispatch]);

  const close = () => dispatch(setQuickViewProductId(null));
  const isWishlisted = product ? wishlistIds.includes(product.id) : false;

  const handleAddToCart = () => {
    if (!product) return;
    dispatch(
      addToCart({
        product,
        size: selectedSize || product.sizes?.[0],
        color: selectedColor || product.colors?.[0]?.name,
        quantity: 1,
      })
    );
    dispatch(
      addToast({
        title: 'Added to Shopping Bag',
        description: `${product.name} · ${selectedSize || product.sizes?.[0]}`,
      })
    );
    close();
    dispatch(setCartDrawerOpen(true));
  };

  return (
    <AnimatePresence>
      {productId && product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={close}
          className="fixed inset-0 z-50 bg-[#111111]/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${product.name}`}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#F5F2EB] text-[#171717] grid grid-cols-1 md:grid-cols-2 overflow-hidden border border-[#171717]/15 shadow-2xl max-h-[90vh]"
          >
            <div className="bg-[#EAE4D7] aspect-[3/4] md:aspect-auto md:h-full overflow-hidden">
              <LuxuryImage
                src={product.images?.[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#77736D]">
                    {product.category} · {product.origin}
                  </p>
                  <button
                    type="button"
                    onClick={close}
                    aria-label="Close quick view"
                    className="p-1.5 text-[#77736D] hover:text-[#171717] transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl mt-2 leading-tight">
                  {product.name}
                </h2>
                <p className="text-lg font-medium tabular-nums mt-2">
                  {formatPrice(product.price)}
                </p>
                <p className="text-sm text-[#59554F] mt-4 leading-relaxed">
                  {product.description}
                </p>

                {/* Color Selection */}
                {product.colors?.length > 0 && (
                  <div className="mt-6">
                    <p className="text-xs tracking-[0.14em] uppercase text-[#77736D]">
                      Finish: <span className="text-[#171717]">{selectedColor}</span>
                    </p>
                    <div className="mt-2.5 flex items-center gap-2.5">
                      {product.colors.map((color) => (
                        <button
                          key={color.name}
                          type="button"
                          onClick={() => setSelectedColor(color.name)}
                          aria-label={color.name}
                          className={`w-7 h-7 rounded-full border transition-all ${
                            selectedColor === color.name
                              ? 'ring-2 ring-[#B49A70] ring-offset-2 ring-offset-[#F5F2EB] border-[#171717]'
                              : 'border-[#171717]/25'
                          }`}
                          style={{ backgroundColor: color.hex }}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Size Selection */}
                {product.sizes?.length > 0 && (
                  <div className="mt-6">
                    <p className="text-xs tracking-[0.14em] uppercase text-[#77736D]">
                      Size
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`px-3.5 py-2 text-xs tracking-wider border transition-colors ${
                            selectedSize === size
                              ? 'bg-[#171717] text-[#F5F2EB] border-[#171717]'
                              : 'bg-white text-[#171717] border-[#171717]/20 hover:border-[#171717]'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-[#171717]/10 space-y-3">
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={handleAddToCart}
                    className="flex-1 py-3.5 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.18em] uppercase hover:bg-[#2B2B2B] transition-colors"
                  >
                    Add to Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => dispatch(toggleWishlist(product.id))}
                    aria-label="Toggle wishlist"
                    className="px-4 border border-[#171717]/25 hover:border-[#171717] flex items-center justify-center transition-colors"
                  >
                    <Heart
                      className="w-4 h-4"
                      fill={isWishlisted ? '#171717' : 'none'}
                    />
                  </button>
                </div>

                <Link
                  to={`/product/${product.id}`}
                  onClick={close}
                  className="block text-center text-xs tracking-[0.16em] uppercase text-[#77736D] hover:text-[#171717] py-1.5 transition-colors"
                >
                  View Full Piece Specifications
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
