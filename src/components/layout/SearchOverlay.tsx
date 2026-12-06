import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { fetchProducts } from '../../api/client';
import { Product } from '../../types';
import { formatINR } from '../../utils/format';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

const TRENDING_TERMS = ['Oversized', 'Embroidery', 'Co-ord', 'Linen Shirt', 'Zari', 'Ivory'];

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetchProducts({
          search: query.trim() || undefined,
          featured: query.trim() ? undefined : true,
          limit: 4,
        });
        setResults(res.products);
      } catch {
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 220);

    return () => clearTimeout(timer);
  }, [query, open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black/45 backdrop-blur-xs">
      <div className="w-full border-b border-[#B39458]/40 bg-[#F7F3EA] shadow-2xl">
        <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8">
          <div className="flex items-center justify-between border-b border-[#17452F]/25 pb-4">
            <div className="flex flex-1 items-center gap-4">
              <Search className="h-5 w-5 text-[#B39458]" strokeWidth={1.6} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search embroidered tees, linen shirts, co-ords..."
                className="w-full bg-transparent text-lg text-[#17452F] placeholder:text-[#17452F]/45 focus:outline-none sm:text-xl"
              />
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close search"
              className="ml-4 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#17452F]/70 hover:text-[#17452F]"
            >
              <span className="hidden sm:inline">ESC</span>
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B39458]">
              Trending:
            </span>
            {TRENDING_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setQuery(term)}
                className="border border-[#17452F]/20 bg-[#EDE6D6]/70 px-3 py-1 text-[11px] font-medium text-[#17452F] transition-colors hover:border-[#17452F] hover:bg-[#17452F] hover:text-[#F7F3EA]"
              >
                {term}
              </button>
            ))}
          </div>

          <div className="mt-8">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#17452F]/70">
                {query.trim() ? `Results for "${query.trim()}"` : 'Curated Highlights'}
              </p>
              <Link
                to={`/shop${query.trim() ? `?search=${encodeURIComponent(query.trim())}` : ''}`}
                onClick={onClose}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#17452F] hover:text-[#B39458]"
              >
                View All <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {loading ? (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="h-56 animate-pulse bg-[#EDE6D6]" />
                ))}
              </div>
            ) : results.length === 0 ? (
              <p className="py-8 text-center text-sm text-[#17452F]/70">
                No pieces matched "{query}". Try searching for "Embroidery" or "Co-ord".
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {results.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.slug}`}
                    onClick={onClose}
                    className="group border border-[#17452F]/10 bg-[#F2ECE0] p-2.5 transition-colors hover:border-[#B39458]"
                  >
                    <div className="aspect-[3/4] overflow-hidden bg-[#EDE6D6]">
                      <img
                        src={product.colors[0].images[0]}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <h4 className="mt-2.5 truncate text-xs font-medium text-[#17452F]">
                      {product.name}
                    </h4>
                    <p className="mt-0.5 text-xs font-semibold text-[#17452F]">
                      {formatINR(product.price)}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="flex-1" onClick={onClose} />
    </div>
  );
}
