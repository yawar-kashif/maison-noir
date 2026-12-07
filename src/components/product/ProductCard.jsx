import { memo } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import { addToCart } from '../../features/cart/cartSlice';
import { selectWishlistIds, toggleWishlist } from '../../features/wishlist/wishlistSlice';
import {
  addToast,
  setCartDrawerOpen,
  setQuickViewProductId,
} from '../../features/ui/uiSlice';
import { formatPrice } from '../../utils/formatters';
import LuxuryImage from '../common/LuxuryImage';

function ProductCard({ product }) {
  const dispatch = useDispatch();
  const wishlistIds = useSelector(selectWishlistIds);
  const isWishlisted = wishlistIds.includes(product.id);

  const primaryImage = product.images?.[0];
  const secondaryImage = product.images?.[1] || product.images?.[0];

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(
      addToCart({
        product,
        size: product.sizes?.[0],
        color: product.colors?.[0]?.name,
        quantity: 1,
      })
    );
    dispatch(
      addToast({
        title: 'Added to Shopping Bag',
        description: `${product.name} · ${product.sizes?.[0]}`,
      })
    );
    dispatch(setCartDrawerOpen(true));
  };

  const handleToggleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleWishlist(product.id));
    dispatch(
      addToast({
        title: isWishlisted ? 'Removed from Wishlist' : 'Saved to Wishlist',
        description: product.name,
        tone: 'info',
      })
    );
  };

  const handleQuickView = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(setQuickViewProductId(product.id));
  };

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] w-full bg-[#EAE4D7] overflow-hidden">
        <Link
          to={`/product/${product.id}`}
          className="block w-full h-full relative"
          aria-label={product.name}
        >
          <LuxuryImage
            src={primaryImage}
            alt={product.name}
            className="w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          />
          {secondaryImage && secondaryImage !== primaryImage && (
            <LuxuryImage
              src={secondaryImage}
              alt={`${product.name} alternate view`}
              className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100"
            />
          )}
        </Link>

        {/* Subtle Top-Right Action Stack */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={handleToggleWishlist}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
            className={`w-9 h-9 flex items-center justify-center border transition-colors ${
              isWishlisted
                ? 'bg-[#171717] text-[#B49A70] border-[#171717]'
                : 'bg-[#F5F2EB]/92 text-[#171717] border-[#171717]/15 hover:bg-white'
            }`}
          >
            <Heart
              className="w-4 h-4"
              fill={isWishlisted ? 'currentColor' : 'none'}
              strokeWidth={1.6}
            />
          </button>

          <button
            type="button"
            onClick={handleQuickView}
            aria-label={`Quick view ${product.name}`}
            className="w-9 h-9 flex items-center justify-center bg-[#F5F2EB]/92 text-[#171717] border border-[#171717]/15 hover:bg-white transition-colors"
          >
            <Eye className="w-4 h-4" strokeWidth={1.6} />
          </button>
        </div>

        {/* Bottom Quick Add Hover Bar */}
        <div className="absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
          <button
            type="button"
            onClick={handleQuickAdd}
            className="w-full py-2.5 bg-[#171717]/95 text-[#F5F2EB] text-[11px] tracking-[0.18em] uppercase flex items-center justify-center gap-2 hover:bg-[#111111] transition-colors"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Quick Add</span>
          </button>
        </div>
      </div>

      {/* Unboxed Clean Editorial Metadata */}
      <div className="pt-4 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center gap-2 text-[11px] tracking-[0.14em] uppercase text-[#77736D]">
            <span>{product.category}</span>
            {product.newArrival && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#B49A70]">New Arrival</span>
              </>
            )}
          </div>
          <Link
            to={`/product/${product.id}`}
            className="block mt-1.5 font-serif text-lg sm:text-xl leading-snug text-[#171717] hover:text-[#B49A70] transition-colors"
          >
            {product.name}
          </Link>
        </div>

        <div className="mt-2 flex items-center justify-between">
          <p className="text-sm font-medium text-[#171717] tabular-nums">
            {formatPrice(product.price)}
          </p>
          {product.colors?.length > 1 && (
            <div className="flex items-center gap-1.5" aria-label="Available finishes">
              {product.colors.map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  className="w-2.5 h-2.5 rounded-full border border-[#171717]/20"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default memo(ProductCard);
