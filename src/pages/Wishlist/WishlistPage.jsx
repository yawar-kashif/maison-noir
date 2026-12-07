import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useGetProductsQuery } from '../../services/api/productApi';
import {
  clearWishlist,
  removeFromWishlist,
  selectWishlistIds,
} from '../../features/wishlist/wishlistSlice';
import { addToCart } from '../../features/cart/cartSlice';
import { addToast, setCartDrawerOpen } from '../../features/ui/uiSlice';
import { formatPrice } from '../../utils/formatters';
import LuxuryImage from '../../components/common/LuxuryImage';

export default function WishlistPage() {
  const dispatch = useDispatch();
  const wishlistIds = useSelector(selectWishlistIds);
  const { data: products = [] } = useGetProductsQuery();

  const savedProducts = useMemo(
    () => products.filter((p) => wishlistIds.includes(p.id)),
    [products, wishlistIds]
  );

  const handleMoveToBag = (product) => {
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
        description: product.name,
      })
    );
    dispatch(setCartDrawerOpen(true));
  };

  if (savedProducts.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 py-24 text-center">
        <Heart className="w-10 h-10 text-[#77736D] mx-auto" strokeWidth={1.25} />
        <h1 className="font-serif text-4xl sm:text-5xl mt-5">
          Your Wishlist is Empty
        </h1>
        <p className="text-sm text-[#77736D] mt-3 max-w-md mx-auto">
          Save pieces from our collections to curate your personal wardrobe
          archive across sessions.
        </p>
        <Link
          to="/shop"
          className="inline-block mt-8 px-8 py-4 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.2em] uppercase hover:bg-[#2B2B2B] transition-colors"
        >
          Discover Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-12 lg:py-20">
      <div className="pb-8 border-b border-[#171717]/12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#77736D]">
            Personal Archive
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl mt-2">Saved Wishlist</h1>
        </div>
        <button
          type="button"
          onClick={() => dispatch(clearWishlist())}
          className="text-xs tracking-[0.16em] uppercase text-[#77736D] hover:text-[#171717] underline underline-offset-4 self-start sm:self-auto"
        >
          Clear Wishlist
        </button>
      </div>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
        {savedProducts.map((product) => (
          <article key={product.id} className="flex flex-col">
            <Link
              to={`/product/${product.id}`}
              className="aspect-[3/4] bg-[#EAE4D7] overflow-hidden editorial-image-zoom block"
            >
              <LuxuryImage
                src={product.images?.[0]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </Link>

            <div className="pt-4 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-[11px] tracking-[0.14em] uppercase text-[#77736D]">
                  {product.category}
                </p>
                <Link
                  to={`/product/${product.id}`}
                  className="font-serif text-xl mt-1 block hover:text-[#B49A70] transition-colors"
                >
                  {product.name}
                </Link>
                <p className="text-sm font-medium tabular-nums mt-1.5">
                  {formatPrice(product.price)}
                </p>
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => handleMoveToBag(product)}
                  className="flex-1 py-3 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.16em] uppercase flex items-center justify-center gap-2 hover:bg-[#2B2B2B] transition-colors"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Add to Bag</span>
                </button>
                <button
                  type="button"
                  onClick={() => dispatch(removeFromWishlist(product.id))}
                  aria-label={`Remove ${product.name} from wishlist`}
                  className="px-3.5 border border-[#171717]/20 hover:border-[#171717] text-[#77736D] hover:text-[#171717] transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
