import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#103222]">
      <div className="relative min-h-[78vh] w-full lg:min-h-[86vh]">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="/images/hero-editorial.jpg"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        {/* Sculpted Editorial Contrast Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#103222]/85 via-[#103222]/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#103222]/75 via-transparent to-black/15" />

        <div className="relative z-10 mx-auto flex min-h-[78vh] max-w-7xl flex-col justify-end px-5 pb-14 pt-20 sm:px-8 lg:min-h-[86vh] lg:justify-center lg:px-10 lg:pb-0">
          <div className="max-w-xl text-[#F7F3EA]">
            <div className="mb-5 inline-flex items-center gap-2 border border-[#B39458]/60 bg-[#17452F]/80 px-3.5 py-1.5 backdrop-blur-xs">
              <Sparkles className="h-3 w-3 text-[#B39458]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B39458]">
                Atelier Capsule 04 • Limited Drop
              </span>
            </div>

            <h1 className="font-editorial text-5xl font-medium leading-[0.96] tracking-tight sm:text-7xl lg:text-[5.25rem]">
              Worn by
              <br />
              <span className="italic text-[#B39458]">whom it fits.</span>
            </h1>

            <p className="mt-6 max-w-md text-sm leading-7 text-[#F7F3EA]/85 sm:text-base">
              Hand-embroidered Indian craft fused with architectural streetwear silhouettes.
              Small-batch 260 GSM combed cottons & raw European linens.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/shop?gender=men"
                className="group inline-flex items-center gap-3 bg-[#17452F] border border-[#B39458] px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F7F3EA] transition-all hover:bg-[#B39458] hover:text-[#103222]"
              >
                <span>Shop Men</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/shop?gender=women"
                className="group inline-flex items-center gap-3 border border-[#F7F3EA]/70 bg-[#F7F3EA]/10 px-8 py-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#F7F3EA] backdrop-blur-xs transition-all hover:border-[#F7F3EA] hover:bg-[#F7F3EA] hover:text-[#17452F]"
              >
                <span>Shop Women</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Quick Category Strip */}
        <div className="relative z-10 border-t border-[#B39458]/30 bg-[#17452F]/90 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 overflow-x-auto px-5 py-3.5 sm:px-8 lg:px-10">
            <span className="shrink-0 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#B39458]">
              Explore By Silhouette
            </span>
            <div className="flex items-center gap-6 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F7F3EA]/90">
              <Link to="/shop?newArrival=true" className="shrink-0 hover:text-[#B39458]">
                New Arrivals
              </Link>
              <Link
                to="/shop?category=oversized-tees"
                className="shrink-0 hover:text-[#B39458]"
              >
                Oversized Tees
              </Link>
              <Link
                to="/shop?category=embroidered-shirts"
                className="shrink-0 hover:text-[#B39458]"
              >
                Embroidered Shirts
              </Link>
              <Link to="/shop?category=co-ords" className="shrink-0 hover:text-[#B39458]">
                Co-ord Sets
              </Link>
              <Link to="/shop?express=true" className="shrink-0 text-[#B39458] hover:underline">
                Express Dispatch
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
