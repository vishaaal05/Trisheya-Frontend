import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { fetchProducts } from '../api/client';
import { CraftManifesto } from '../components/home/CraftManifesto';
import { EditorialPromoGrid } from '../components/home/EditorialPromoGrid';
import { HeroSection } from '../components/home/HeroSection';
import { LookbookSection } from '../components/home/LookbookSection';
import { ProductCard } from '../components/product/ProductCard';
import { Product } from '../types';

type CuratedTab = 'all' | 'men' | 'women' | 'new' | 'express';

const TABS: { key: CuratedTab; label: string }[] = [
  { key: 'all', label: 'Featured' },
  { key: 'new', label: 'New Drops' },
  { key: 'men', label: 'Men' },
  { key: 'women', label: 'Women' },
  { key: 'express', label: 'Express Dispatch' },
];

export function HomePage() {
  const [activeTab, setActiveTab] = useState<CuratedTab>('all');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params: Record<string, unknown> = { limit: 8 };
    if (activeTab === 'men') params.gender = 'men';
    if (activeTab === 'women') params.gender = 'women';
    if (activeTab === 'new') params.newArrival = true;
    if (activeTab === 'express') params.express = true;
    if (activeTab === 'all') params.featured = true;

    fetchProducts(params)
      .then((res) => setProducts(res.products))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [activeTab]);

  return (
    <div>
      <HeroSection />
      <EditorialPromoGrid />

      {/* Featured & Curated Drops Section (Snitch Speed + CK Clean Grid) */}
      <section className="border-t border-[#17452F]/12 bg-[#F7F3EA] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-9 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B39458]">
                Curated For You
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-medium text-[#17452F] sm:text-5xl">
                Signature Drops
              </h2>
              <p className="mt-2 max-w-lg text-xs leading-relaxed text-[#17452F]/70">
                Hover any silhouette to quick-add your size directly to your bag.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {TABS.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  className={`border px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors ${
                    activeTab === tab.key
                      ? 'border-[#17452F] bg-[#17452F] text-[#F7F3EA]'
                      : 'border-[#17452F]/20 bg-[#F2ECE0] text-[#17452F] hover:border-[#B39458]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="space-y-3">
                  <div className="aspect-[3/4] animate-pulse bg-[#EDE6D6]" />
                  <div className="h-4 w-3/4 animate-pulse bg-[#EDE6D6]" />
                  <div className="h-4 w-1/3 animate-pulse bg-[#EDE6D6]" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-6 lg:grid-cols-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}

          <div className="mt-12 flex justify-center">
            <Link
              to="/shop"
              className="inline-flex items-center gap-3 border border-[#17452F] bg-[#17452F] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F7F3EA] transition-colors hover:bg-[#103222]"
            >
              <span>View Full Collection</span>
              <ArrowRight className="h-4 w-4 text-[#B39458]" />
            </Link>
          </div>
        </div>
      </section>

      <CraftManifesto />
      <LookbookSection />

      {/* Closing Atelier Statement */}
      <section className="bg-[#F7F3EA] py-20 text-center">
        <div className="mx-auto max-w-3xl px-5">
          <span className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#B39458]">
            The Trisheya Ethos
          </span>
          <h2 className="font-editorial mt-4 text-4xl font-medium italic text-[#17452F] sm:text-5xl">
            “Designed with intention. Made to be remembered.”
          </h2>
          <p className="mt-4 text-xs uppercase tracking-[0.24em] text-[#17452F]/65">
            Small-Batch Hand Embroidery • Combed Indian Cotton • Bengaluru & Jaipur
          </p>
        </div>
      </section>
    </div>
  );
}
