import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  CheckCircle2,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  Star,
  Truck,
} from 'lucide-react';
import {
  useGetProductByIdQuery,
  useGetProductsQuery,
} from '../../services/api/productApi';
import { addToCart } from '../../features/cart/cartSlice';
import {
  recordRecentlyViewed,
  selectRecentlyViewedIds,
  selectWishlistIds,
  toggleWishlist,
} from '../../features/wishlist/wishlistSlice';
import { addToast, setCartDrawerOpen } from '../../features/ui/uiSlice';
import { formatPrice } from '../../utils/formatters';
import LuxuryImage from '../../components/common/LuxuryImage';
import ProductCard from '../../components/product/ProductCard';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { data: product, isLoading, isError } = useGetProductByIdQuery(id);
  const { data: allProducts = [] } = useGetProductsQuery();
  const wishlistIds = useSelector(selectWishlistIds);
  const recentlyViewedIds = useSelector(selectRecentlyViewedIds);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState('details');

  useEffect(() => {
    if (product) {
      setActiveImageIndex(0);
      setSelectedSize(product.sizes?.[0] || '');
      setSelectedColor(product.colors?.[0]?.name || '');
      setQuantity(1);
      dispatch(recordRecentlyViewed(product.id));
    }
  }, [product, dispatch]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return allProducts
      .filter((p) => p.id !== product.id && p.category === product.category)
      .slice(0, 3);
  }, [allProducts, product]);

  const recentlyViewedProducts = useMemo(() => {
    return recentlyViewedIds
      .filter((vid) => vid !== id)
      .map((vid) => allProducts.find((p) => p.id === vid))
      .filter(Boolean)
      .slice(0, 3);
  }, [recentlyViewedIds, allProducts, id]);

  if (isLoading) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 animate-pulse">
          <div className="lg:col-span-7 aspect-[3/4] bg-[#E8E2D6]" />
          <div className="lg:col-span-5 space-y-6">
            <div className="h-4 w-32 bg-[#E8E2D6]" />
            <div className="h-10 w-3/4 bg-[#E8E2D6]" />
            <div className="h-6 w-24 bg-[#E8E2D6]" />
            <div className="h-32 w-full bg-[#E8E2D6]" />
          </div>
        </div>
      </div>
    );
  }

  if (isError || !product) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 py-24 text-center">
        <h1 className="font-serif text-4xl">Piece Not Found</h1>
        <p className="text-sm text-[#77736D] mt-3">
          The requested creation is unavailable or has left the seasonal archive.
        </p>
        <Link
          to="/shop"
          className="inline-block mt-8 px-8 py-3.5 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.18em] uppercase"
        >
          Return to Boutique
        </Link>
      </div>
    );
  }

  const isWishlisted = wishlistIds.includes(product.id);
  const images = product.images?.length ? product.images : [];

  const handleAddToCart = () => {
    dispatch(
      addToCart({
        product,
        size: selectedSize || product.sizes?.[0],
        color: selectedColor || product.colors?.[0]?.name,
        quantity,
      })
    );
    dispatch(
      addToast({
        title: 'Added to Shopping Bag',
        description: `${quantity} × ${product.name}`,
      })
    );
    dispatch(setCartDrawerOpen(true));
  };

  return (
    <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-10 lg:py-16">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-[#77736D]">
        <Link to="/" className="hover:text-[#171717] transition-colors">
          Home
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link to="/shop" className="hover:text-[#171717] transition-colors">
          Shop
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link
          to={`/shop?category=${encodeURIComponent(product.category)}`}
          className="hover:text-[#171717] transition-colors"
        >
          {product.category}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-[#171717] truncate">{product.name}</span>
      </nav>

      {/* Main Sticky 2-Column Product Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        {/* Left Image Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <div className="aspect-[3/4] w-full bg-[#EAE4D7] overflow-hidden">
            <LuxuryImage
              src={images[activeImageIndex] || images[0]}
              alt={product.name}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>

          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {images.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={`aspect-[3/4] bg-[#EAE4D7] overflow-hidden border transition-all ${
                    activeImageIndex === idx
                      ? 'border-[#171717]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <LuxuryImage
                    src={imgUrl}
                    alt={`${product.name} angle ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Contiguous Purchase Module */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
          <div>
            <div className="flex items-center justify-between gap-4 text-xs tracking-[0.16em] uppercase text-[#77736D]">
              <span>
                {product.category} · {product.origin}
              </span>
              <span className="tabular-nums">SKU {product.sku}</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.1] mt-2">
              {product.name}
            </h1>
            <p className="text-sm text-[#77736D] mt-1.5">{product.subtitle}</p>

            <div className="mt-4 flex items-center justify-between">
              <p className="text-2xl font-medium tabular-nums">
                {formatPrice(product.price)}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-[#59554F] tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#B49A70] text-[#B49A70]" />
                <span>{product.rating.toFixed(1)}</span>
                <span className="text-[#77736D]">({product.reviewCount} reviews)</span>
              </div>
            </div>
          </div>

          <p className="text-sm text-[#4B4843] leading-relaxed border-t border-[#171717]/10 pt-5">
            {product.description}
          </p>

          {/* Color Selector */}
          {product.colors?.length > 0 && (
            <div>
              <p className="text-xs tracking-[0.16em] uppercase text-[#77736D]">
                Colorway: <span className="text-[#171717]">{selectedColor}</span>
              </p>
              <div className="mt-3 flex items-center gap-3">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    aria-label={c.name}
                    className={`w-8 h-8 rounded-full border transition-transform ${
                      selectedColor === c.name
                        ? 'ring-2 ring-[#B49A70] ring-offset-2 ring-offset-[#F5F2EB] border-[#171717] scale-105'
                        : 'border-[#171717]/20 hover:scale-105'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Size Selector */}
          {product.sizes?.length > 0 && (
            <div>
              <div className="flex items-center justify-between text-xs">
                <span className="tracking-[0.16em] uppercase text-[#77736D]">
                  Select Size
                </span>
                <span className="text-[#77736D]">True to Atelier Sizing</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[52px] px-4 py-2.5 text-xs tracking-wider border transition-colors ${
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

          {/* Stock & Quantity */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="inline-flex items-center border border-[#171717]/20 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-11 h-11 flex items-center justify-center hover:bg-[#F5F2EB] transition-colors"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-12 text-center text-sm tabular-nums">{quantity}</span>
              <button
                type="button"
                onClick={() =>
                  setQuantity((q) => Math.min(product.stock || 10, q + 1))
                }
                aria-label="Increase quantity"
                className="w-11 h-11 flex items-center justify-center hover:bg-[#F5F2EB] transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs text-[#4B4843]">
              <CheckCircle2 className="w-4 h-4 text-[#B49A70]" />
              <span>
                {product.stock <= 5
                  ? `Limited Atelier Stock (${product.stock} left)`
                  : 'In Stock · Ready for Dispatch'}
              </span>
            </div>
          </div>

          {/* Primary Purchase Actions */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={handleAddToCart}
              className="flex-1 py-4 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.2em] uppercase font-medium hover:bg-[#2B2B2B] transition-colors"
            >
              Add to Bag — {formatPrice(product.price * quantity)}
            </button>
            <button
              type="button"
              onClick={() => {
                dispatch(toggleWishlist(product.id));
                dispatch(
                  addToast({
                    title: isWishlisted ? 'Removed from Wishlist' : 'Saved to Wishlist',
                    description: product.name,
                    tone: 'info',
                  })
                );
              }}
              aria-label="Toggle wishlist"
              className="w-14 border border-[#171717]/25 bg-white hover:border-[#171717] flex items-center justify-center transition-colors"
            >
              <Heart
                className="w-5 h-5"
                fill={isWishlisted ? '#171717' : 'none'}
              />
            </button>
          </div>

          {/* Specifications & Shipping Accordions */}
          <div className="border-t border-[#171717]/12 divide-y divide-[#171717]/12 pt-2">
            <div>
              <button
                type="button"
                onClick={() =>
                  setOpenAccordion(openAccordion === 'details' ? '' : 'details')
                }
                className="w-full py-4 flex items-center justify-between text-xs tracking-[0.16em] uppercase font-medium"
              >
                <span>Materials &amp; Specifications</span>
                <span>{openAccordion === 'details' ? '−' : '+'}</span>
              </button>
              {openAccordion === 'details' && (
                <ul className="pb-5 space-y-2 text-sm text-[#59554F]">
                  {product.details?.map((line) => (
                    <li key={line}>· {line}</li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() =>
                  setOpenAccordion(openAccordion === 'shipping' ? '' : 'shipping')
                }
                className="w-full py-4 flex items-center justify-between text-xs tracking-[0.16em] uppercase font-medium"
              >
                <span>Complimentary Delivery &amp; Returns</span>
                <span>{openAccordion === 'shipping' ? '−' : '+'}</span>
              </button>
              {openAccordion === 'shipping' && (
                <div className="pb-5 space-y-3 text-sm text-[#59554F]">
                  <p className="flex items-start gap-2.5">
                    <Truck className="w-4 h-4 text-[#B49A70] shrink-0 mt-0.5" />
                    <span>
                      Complimentary insured DHL Express delivery on orders over $500
                      (2–4 business days worldwide).
                    </span>
                  </p>
                  <p className="flex items-start gap-2.5">
                    <ShieldCheck className="w-4 h-4 text-[#B49A70] shrink-0 mt-0.5" />
                    <span>
                      30-day complimentary return courier with pre-printed atelier
                      waybill.
                    </span>
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Pieces */}
      {relatedProducts.length > 0 && (
        <section className="mt-24 pt-16 border-t border-[#171717]/12">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs tracking-[0.2em] uppercase text-[#77736D]">
                Complementary Pieces
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl mt-1">
                From {product.category}
              </h2>
            </div>
            <Link
              to={`/shop?category=${encodeURIComponent(product.category)}`}
              className="text-xs tracking-[0.16em] uppercase text-[#B49A70] hover:text-[#171717]"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed Pieces */}
      {recentlyViewedProducts.length > 0 && (
        <section className="mt-20 pt-14 border-t border-[#171717]/12">
          <p className="text-xs tracking-[0.2em] uppercase text-[#77736D]">
            Your Archive Trail
          </p>
          <h2 className="font-serif text-3xl mt-1 mb-10">Recently Viewed</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentlyViewedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
