import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const SILHOUETTE_TILES = [
  {
    title: 'Oversized Tees',
    tag: '260–280 GSM',
    image: '/images/prod-olive-tee.jpg',
    to: '/shop?category=oversized-tees',
  },
  {
    title: 'Street Shirts',
    tag: 'Linen & Poplin',
    image: '/images/prod-street-shirt.jpg',
    to: '/shop?category=embroidered-shirts',
  },
  {
    title: 'Signature Co-ords',
    tag: 'Two-Piece Edits',
    image: '/images/promo-women.jpg',
    to: '/shop?category=co-ords',
  },
  {
    title: 'Zari Overshirts',
    tag: 'Heavy Canvas',
    image: '/images/prod-zari-jacket.jpg',
    to: '/shop?category=layers',
  },
];

export function EditorialPromoGrid() {
  return (
    <section className="bg-[#F7F3EA] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Calvin Klein Style Dual Campaign Split */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Link
            to="/shop?gender=men"
            className="group relative aspect-[4/5] overflow-hidden border border-[#17452F]/15 bg-[#EDE6D6]"
          >
            <img
              src="/images/promo-men.jpg"
              alt="Men's Architectural Streetwear"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#103222]/85 via-[#103222]/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 text-[#F7F3EA]">
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
                Men’s Edit • Drop 04
              </span>
              <h2 className="font-editorial mt-2 text-3xl font-medium sm:text-4xl">
                Architectural Streetwear
              </h2>
              <p className="mt-2 max-w-sm text-xs text-[#F7F3EA]/80">
                Boxy overshirts, deep forest co-ords, and 280 GSM monogram jersey.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 border-b border-[#B39458] pb-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B39458]">
                Shop Men <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </Link>

          <Link
            to="/shop?gender=women"
            className="group relative aspect-[4/5] overflow-hidden border border-[#17452F]/15 bg-[#EDE6D6]"
          >
            <img
              src="/images/promo-women.jpg"
              alt="Women's Ivory Heritage Resort"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#103222]/85 via-[#103222]/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-7 sm:p-9 text-[#F7F3EA]">
              <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
                Women’s Edit • Atelier
              </span>
              <h2 className="font-editorial mt-2 text-3xl font-medium sm:text-4xl">
                Ivory Botanical Resort
              </h2>
              <p className="mt-2 max-w-sm text-xs text-[#F7F3EA]/80">
                Fluid linen-silk tailoring finished with delicate antique gold needlework.
              </p>
              <span className="mt-5 inline-flex items-center gap-2 border-b border-[#B39458] pb-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B39458]">
                Shop Women <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
        </div>

        {/* Snitch-style Category Strip */}
        <div className="mt-14">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
                Curated Categories
              </p>
              <h3 className="font-editorial mt-1 text-3xl font-medium text-[#17452F]">
                Shop by Silhouette
              </h3>
            </div>
            <Link
              to="/shop"
              className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#17452F] underline decoration-[#B39458] underline-offset-4 hover:text-[#B39458]"
            >
              View All Pieces
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {SILHOUETTE_TILES.map((tile) => (
              <Link
                key={tile.title}
                to={tile.to}
                className="group relative aspect-[3/4] overflow-hidden border border-[#17452F]/12 bg-[#F2ECE0]"
              >
                <img
                  src={tile.image}
                  alt={tile.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#103222]/85 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-[#F7F3EA]">
                  <span className="text-[9px] uppercase tracking-[0.24em] text-[#B39458]">
                    {tile.tag}
                  </span>
                  <div className="mt-1 flex items-center justify-between">
                    <h4 className="font-editorial text-xl font-medium">{tile.title}</h4>
                    <ArrowUpRight className="h-4 w-4 text-[#B39458] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
