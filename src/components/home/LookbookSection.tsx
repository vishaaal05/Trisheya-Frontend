import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Sparkles } from 'lucide-react';
import { fetchLookbooks } from '../../api/client';
import { useCart } from '../../context/CartContext';
import { Lookbook } from '../../types';
import { formatINR } from '../../utils/format';

export function LookbookSection() {
  const [lookbooks, setLookbooks] = useState<Lookbook[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const { addToCart } = useCart();

  useEffect(() => {
    fetchLookbooks()
      .then(setLookbooks)
      .catch(() => setLookbooks([]));
  }, []);

  if (lookbooks.length === 0) return null;

  const activeLook = lookbooks[activeIdx];
  const bundlePrice = activeLook.resolvedItems.reduce(
    (sum, entry) => sum + entry.product.price,
    0
  );

  const handleAddFullLook = () => {
    activeLook.resolvedItems.forEach((entry, idx) => {
      const defaultSize = entry.product.sizes.includes('M')
        ? 'M'
        : entry.product.sizes[0];
      addToCart(
        entry.product,
        defaultSize,
        entry.product.colors[0].name,
        1,
        idx === activeLook.resolvedItems.length - 1
      );
    });
  };

  return (
    <section id="lookbook" className="bg-[#EDE6D6]/60 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B39458]">
              <Sparkles className="h-3.5 w-3.5" /> Shop The Look
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-medium text-[#17452F] sm:text-5xl">
              Complete the Silhouette
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {lookbooks.map((look, idx) => (
              <button
                key={look.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`border px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors ${
                  activeIdx === idx
                    ? 'border-[#17452F] bg-[#17452F] text-[#F7F3EA]'
                    : 'border-[#17452F]/25 bg-[#F7F3EA] text-[#17452F] hover:border-[#B39458]'
                }`}
              >
                0{idx + 1}. {look.title.split(' ').slice(0, 2).join(' ')}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 border border-[#B39458]/35 bg-[#F7F3EA] p-5 sm:p-8 lg:grid-cols-12">
          {/* Editorial Look Cover */}
          <div className="relative overflow-hidden lg:col-span-5">
            <img
              src={activeLook.coverImage}
              alt={activeLook.title}
              className="aspect-[3/4] h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#103222]/90 via-[#103222]/40 to-transparent p-6 text-[#F7F3EA]">
              <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
                {activeLook.occasion}
              </p>
              <h3 className="font-editorial mt-1 text-2xl font-medium">{activeLook.title}</h3>
              <p className="mt-1 text-xs text-[#F7F3EA]/80">{activeLook.subtitle}</p>
            </div>
          </div>

          {/* Styled Pieces Breakdown */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#B39458]">
                Garments in This Look ({activeLook.resolvedItems.length})
              </p>
              <div className="divide-y divide-[#17452F]/12">
                {activeLook.resolvedItems.map(({ role, product }) => {
                  const defaultSize = product.sizes.includes('M') ? 'M' : product.sizes[0];
                  return (
                    <div
                      key={product.id}
                      className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-4">
                        <Link
                          to={`/product/${product.slug}`}
                          className="h-20 w-16 shrink-0 overflow-hidden border border-[#17452F]/15 bg-[#EDE6D6]"
                        >
                          <img
                            src={product.colors[0].images[0]}
                            alt={product.name}
                            className="h-full w-full object-cover"
                          />
                        </Link>
                        <div>
                          <span className="text-[9px] font-semibold uppercase tracking-[0.22em] text-[#B39458]">
                            {role}
                          </span>
                          <Link
                            to={`/product/${product.slug}`}
                            className="block text-sm font-semibold text-[#17452F] hover:text-[#B39458]"
                          >
                            {product.name}
                          </Link>
                          <p className="mt-0.5 text-xs text-[#17452F]/65">
                            {product.fit} Fit • {formatINR(product.price)}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Link
                          to={`/product/${product.slug}`}
                          className="border border-[#17452F]/25 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#17452F] hover:border-[#17452F]"
                        >
                          Select Size
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            addToCart(product, defaultSize, product.colors[0].name, 1, true)
                          }
                          className="bg-[#17452F] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#F7F3EA] hover:bg-[#103222]"
                        >
                          + Bag ({defaultSize})
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-[#B39458]/35 pt-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#17452F]/65">
                  Complete Look Total
                </p>
                <p className="font-editorial text-3xl font-semibold text-[#17452F]">
                  {formatINR(bundlePrice)}
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddFullLook}
                className="inline-flex w-full items-center justify-center gap-2.5 bg-[#17452F] px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F7F3EA] transition-colors hover:bg-[#103222] sm:w-auto"
              >
                <ShoppingBag className="h-4 w-4 text-[#B39458]" />
                <span>Add Complete Look (Size M)</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
