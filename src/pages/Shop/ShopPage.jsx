import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useGetCategoriesQuery, useGetProductsQuery } from '../../services/api/productApi';
import ProductCard from '../../components/product/ProductCard';
import { SkeletonCard } from '../../components/common/SkeletonCard';

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices', min: undefined, max: undefined },
  { id: 'under-750', label: 'Under $750', min: 0, max: 750 },
  { id: '750-2000', label: '$750 – $2,000', min: 750, max: 2000 },
  { id: 'over-2000', label: 'Over $2,000', min: 2000, max: undefined },
];

const SORT_OPTIONS = [
  { id: 'featured', label: 'Curated Featured' },
  { id: 'newest', label: 'Newest Arrivals' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
  { id: 'rating', label: 'Client Rating' },
];

const PAGE_SIZE = 6;

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const initialSearch = searchParams.get('search') || '';

  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState(initialSearch);
  const [priceRangeId, setPriceRangeId] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    setCategory(searchParams.get('category') || 'All');
    setSearch(searchParams.get('search') || '');
    setVisibleCount(PAGE_SIZE);
  }, [searchParams]);

  const activeRange = useMemo(
    () => PRICE_RANGES.find((r) => r.id === priceRangeId) || PRICE_RANGES[0],
    [priceRangeId]
  );

  const { data: categories = [] } = useGetCategoriesQuery();
  const {
    data: products = [],
    isLoading,
    isError,
    refetch,
  } = useGetProductsQuery({
    category,
    search,
    minPrice: activeRange.min,
    maxPrice: activeRange.max,
    sortBy,
  });

  const visibleProducts = products.slice(0, visibleCount);
  const hasMore = visibleCount < products.length;

  const updateCategory = (nextCat) => {
    setCategory(nextCat);
    setVisibleCount(PAGE_SIZE);
    const next = new URLSearchParams(searchParams);
    if (nextCat === 'All') {
      next.delete('category');
    } else {
      next.set('category', nextCat);
    }
    setSearchParams(next, { replace: true });
  };

  const resetAllFilters = () => {
    setCategory('All');
    setSearch('');
    setPriceRangeId('all');
    setSortBy('featured');
    setVisibleCount(PAGE_SIZE);
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 py-12 lg:py-20">
      {/* Page Editorial Header */}
      <div className="pb-10 border-b border-[#171717]/12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-xs tracking-[0.2em] uppercase text-[#77736D]">
            Maison Noir Boutique
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl mt-2">
            {category === 'All' ? 'All Collections' : category}
          </h1>
          <p className="text-sm text-[#77736D] mt-2 tabular-nums">
            {products.length} {products.length === 1 ? 'piece' : 'pieces'} available
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-[#77736D] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            placeholder="Search pieces..."
            aria-label="Filter products by keyword"
            className="w-full pl-10 pr-9 py-3 bg-white border border-[#171717]/15 text-sm focus:border-[#171717] focus:outline-none"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#77736D] hover:text-[#171717]"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category & Filter Bar */}
      <div className="py-6 border-b border-[#171717]/10 flex flex-col xl:flex-row xl:items-center justify-between gap-6">
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Category filter"
        >
          <button
            type="button"
            onClick={() => updateCategory('All')}
            className={`px-3.5 py-2 text-xs tracking-[0.14em] uppercase border transition-colors whitespace-nowrap ${
              category === 'All'
                ? 'bg-[#171717] text-[#F5F2EB] border-[#171717]'
                : 'bg-transparent text-[#59554F] border-[#171717]/15 hover:border-[#171717]'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => updateCategory(cat.slug)}
              className={`px-3.5 py-2 text-xs tracking-[0.14em] uppercase border transition-colors whitespace-nowrap ${
                category === cat.slug
                  ? 'bg-[#171717] text-[#F5F2EB] border-[#171717]'
                  : 'bg-transparent text-[#59554F] border-[#171717]/15 hover:border-[#171717]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Price & Sort Selectors */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 text-xs text-[#77736D]">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span className="uppercase tracking-[0.14em]">Filter:</span>
          </div>

          <select
            aria-label="Filter by price range"
            value={priceRangeId}
            onChange={(e) => {
              setPriceRangeId(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            className="px-3.5 py-2 bg-white border border-[#171717]/15 text-xs tracking-wide focus:border-[#171717] focus:outline-none"
          >
            {PRICE_RANGES.map((range) => (
              <option key={range.id} value={range.id}>
                {range.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-3.5 py-2 bg-white border border-[#171717]/15 text-xs tracking-wide focus:border-[#171717] focus:outline-none"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Product Grid / States */}
      <div className="mt-12">
        {isError ? (
          <div className="py-20 text-center bg-white border border-[#171717]/10 p-8">
            <p className="font-serif text-3xl">Unable to load boutique catalog</p>
            <p className="text-sm text-[#77736D] mt-2">
              Please verify your network connection and try again.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-6 px-7 py-3 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.18em] uppercase"
            >
              Retry
            </button>
          </div>
        ) : isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {Array.from({ length: 6 }).map((_, idx) => (
              <SkeletonCard key={idx} />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="py-20 text-center bg-white border border-[#171717]/10 p-8">
            <p className="font-serif text-3xl">No pieces match your selection</p>
            <p className="text-sm text-[#77736D] mt-2">
              Clear active filters or browse another Maison Noir department.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-6 px-7 py-3 bg-[#171717] text-[#F5F2EB] text-xs tracking-[0.18em] uppercase hover:bg-[#2B2B2B] transition-colors"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {hasMore && (
              <div className="mt-16 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                  className="px-10 py-4 border border-[#171717] text-xs tracking-[0.2em] uppercase hover:bg-[#171717] hover:text-[#F5F2EB] transition-colors"
                >
                  Load More Pieces ({products.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
