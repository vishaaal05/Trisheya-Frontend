import { useEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, Zap } from 'lucide-react';
import { fetchProducts } from '../api/client';
import { ProductCard } from '../components/product/ProductCard';
import { Product } from '../types';
import { CATEGORY_LABELS } from '../utils/format';

const GENDERS = [
  { value: 'all', label: 'All' },
  { value: 'men', label: 'Men' },
  { value: 'women', label: 'Women' },
  { value: 'unisex', label: 'Unisex' },
];

const CATEGORIES = [
  { value: 'all', label: 'All Silhouettes' },
  { value: 'oversized-tees', label: 'Oversized Tees' },
  { value: 'embroidered-shirts', label: 'Embroidered Shirts' },
  { value: 'co-ords', label: 'Co-ord Sets' },
  { value: 'layers', label: 'Overshirts & Hoodies' },
  { value: 'bottoms', label: 'Tailored Bottoms' },
];

const FITS = ['Oversized', 'Relaxed', 'Boxy', 'Tailored'];
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export function ShopPage() {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const pathGender =
    location.pathname === '/men'
      ? 'men'
      : location.pathname === '/women'
      ? 'women'
      : null;

  const gender = searchParams.get('gender') || pathGender || 'all';
  const category = searchParams.get('category') || 'all';
  const fit = searchParams.get('fit') || '';
  const size = searchParams.get('size') || '';
  const sort = (searchParams.get('sort') || 'featured') as
    | 'featured'
    | 'newest'
    | 'price-asc'
    | 'price-desc';
  const search = searchParams.get('search') || '';
  const newArrival =
    searchParams.get('newArrival') === 'true' || location.pathname === '/new-arrivals';
  const express = searchParams.get('express') === 'true';

  useEffect(() => {
    setLoading(true);
    fetchProducts({
      gender: gender !== 'all' ? gender : undefined,
      category: category !== 'all' ? category : undefined,
      fit: fit || undefined,
      size: size || undefined,
      sort,
      search: search || undefined,
      newArrival: newArrival || undefined,
      express: express || undefined,
      limit: 36,
    })
      .then((res) => {
        setProducts(res.products);
        setTotal(res.meta.total);
      })
      .catch(() => {
        setProducts([]);
        setTotal(0);
      })
      .finally(() => setLoading(false));
  }, [gender, category, fit, size, sort, search, newArrival, express]);

  const updateParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all' || value === 'false') {
      next.delete(key);
    } else {
      next.set(key, value);
    }
    setSearchParams(next);
  };

  const clearAllFilters = () => {
    setSearchParams({});
  };

  const pageHeading = search
    ? `Search: “${search}”`
    : newArrival
    ? 'New Season Drops'
    : gender === 'men'
    ? 'Men’s Collection'
    : gender === 'women'
    ? 'Women’s Collection'
    : category !== 'all'
    ? CATEGORY_LABELS[category] || 'Collection'
    : 'All Atelier Pieces';

  const FilterPanel = (
    <div className="space-y-7">
      {/* Gender */}
      <div>
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#B39458]">
          Collection
        </p>
        <div className="flex flex-wrap gap-2">
          {GENDERS.map((g) => (
            <button
              key={g.value}
              type="button"
              onClick={() => updateParam('gender', g.value)}
              className={`border px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                gender === g.value
                  ? 'border-[#17452F] bg-[#17452F] text-[#F7F3EA]'
                  : 'border-[#17452F]/20 bg-[#F2ECE0] text-[#17452F] hover:border-[#B39458]'
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      {/* Category */}
      <div>
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#B39458]">
          Silhouette
        </p>
        <ul className="space-y-2">
          {CATEGORIES.map((c) => (
            <li key={c.value}>
              <button
                type="button"
                onClick={() => updateParam('category', c.value)}
                className={`text-xs transition-colors ${
                  category === c.value
                    ? 'font-semibold text-[#17452F] underline decoration-[#B39458] underline-offset-4'
                    : 'text-[#17452F]/70 hover:text-[#17452F]'
                }`}
              >
                {c.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Fit */}
      <div>
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#B39458]">
          Fit Profile
        </p>
        <div className="flex flex-wrap gap-2">
          {FITS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => updateParam('fit', fit === f ? null : f)}
              className={`border px-3 py-1.5 text-[11px] font-medium transition-colors ${
                fit === f
                  ? 'border-[#17452F] bg-[#17452F] text-[#F7F3EA]'
                  : 'border-[#17452F]/20 bg-[#F2ECE0] text-[#17452F] hover:border-[#B39458]'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Size */}
      <div>
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#B39458]">
          Size
        </p>
        <div className="grid grid-cols-3 gap-2">
          {SIZES.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => updateParam('size', size === s ? null : s)}
              className={`border py-2 text-[11px] font-semibold transition-colors ${
                size === s
                  ? 'border-[#17452F] bg-[#17452F] text-[#F7F3EA]'
                  : 'border-[#17452F]/20 bg-[#F2ECE0] text-[#17452F] hover:border-[#B39458]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Express & New */}
      <div className="space-y-2.5 border-t border-[#17452F]/12 pt-5">
        <label className="flex cursor-pointer items-center justify-between text-xs font-medium text-[#17452F]">
          <span className="inline-flex items-center gap-1.5">
            <Zap className="h-3.5 w-3.5 text-[#B39458]" /> Express Dispatch Only
          </span>
          <input
            type="checkbox"
            checked={express}
            onChange={(e) => updateParam('express', e.target.checked ? 'true' : null)}
            className="h-4 w-4 accent-[#17452F]"
          />
        </label>
        <label className="flex cursor-pointer items-center justify-between text-xs font-medium text-[#17452F]">
          <span>New Arrivals Only</span>
          <input
            type="checkbox"
            checked={newArrival}
            onChange={(e) => updateParam('newArrival', e.target.checked ? 'true' : null)}
            className="h-4 w-4 accent-[#17452F]"
          />
        </label>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F3EA] pb-20 pt-8 sm:pt-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header Bar */}
        <div className="flex flex-col justify-between gap-5 border-b border-[#B39458]/35 pb-7 sm:flex-row sm:items-end">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
              Trisheya Catalog
            </p>
            <h1 className="font-editorial mt-2 text-4xl font-medium text-[#17452F] sm:text-5xl">
              {pageHeading}
            </h1>
            <p className="mt-2 text-xs text-[#17452F]/70">
              Showing {total} handcrafted small-batch {total === 1 ? 'piece' : 'pieces'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              className="inline-flex items-center gap-2 border border-[#17452F]/30 bg-[#F2ECE0] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#17452F] lg:hidden"
            >
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#B39458]" /> Filters
            </button>

            <div className="flex items-center gap-2">
              <label
                htmlFor="sort-select"
                className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#17452F]/70"
              >
                Sort:
              </label>
              <select
                id="sort-select"
                value={sort}
                onChange={(e) => updateParam('sort', e.target.value)}
                className="border border-[#17452F]/25 bg-[#F2ECE0] px-3.5 py-2 text-xs font-medium text-[#17452F] focus:border-[#17452F] focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="newest">Newest Drops</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Desktop Sticky Sidebar */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28 border border-[#17452F]/12 bg-[#F2ECE0]/70 p-6">
              <div className="mb-6 flex items-center justify-between border-b border-[#17452F]/12 pb-3">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#17452F]">
                  Refine
                </span>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B39458] hover:underline"
                >
                  Reset
                </button>
              </div>
              {FilterPanel}
            </div>
          </aside>

          {/* Product Grid */}
          <div className="lg:col-span-9">
            {loading ? (
              <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div key={n} className="space-y-3">
                    <div className="aspect-[3/4] animate-pulse bg-[#EDE6D6]" />
                    <div className="h-4 w-3/4 animate-pulse bg-[#EDE6D6]" />
                    <div className="h-4 w-1/3 animate-pulse bg-[#EDE6D6]" />
                  </div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="border border-[#B39458]/35 bg-[#F2ECE0] p-12 text-center">
                <h3 className="font-editorial text-3xl text-[#17452F]">
                  No silhouettes match your current filters
                </h3>
                <p className="mt-2 text-xs text-[#17452F]/70">
                  Reset your filters to explore the complete Trisheya collection.
                </p>
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="mt-6 bg-[#17452F] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F7F3EA]"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 sm:gap-x-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 flex h-full w-[85%] max-w-sm flex-col bg-[#F7F3EA] p-6 shadow-2xl">
            <div className="mb-6 flex items-center justify-between border-b border-[#17452F]/15 pb-4">
              <span className="font-editorial text-2xl font-medium">Filter Collection</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto">{FilterPanel}</div>
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#17452F]/15 pt-4">
              <button
                type="button"
                onClick={clearAllFilters}
                className="border border-[#17452F] py-3 text-[11px] font-semibold uppercase tracking-[0.2em]"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="bg-[#17452F] py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F7F3EA]"
              >
                Apply ({total})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
