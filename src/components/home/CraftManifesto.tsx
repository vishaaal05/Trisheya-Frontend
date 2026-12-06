import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const PILLARS = [
  {
    num: '01',
    title: 'Hand Embroidery',
    text: 'Every motif is handcrafted by master artisans in Jaipur, making each garment quietly one of a kind.',
  },
  {
    num: '02',
    title: '260–420 GSM Cotton',
    text: 'Dense, breathable long-staple combed cottons & European linens chosen for enduring structure.',
  },
  {
    num: '03',
    title: 'Small-Batch Drops',
    text: 'Numbered micro-capsules of 100–150 pieces keep our silhouettes rare, intentional, and waste-free.',
  },
  {
    num: '04',
    title: 'Made in India',
    text: 'Rooted in Indian textile mastery, tailored for contemporary global streets.',
  },
];

export function CraftManifesto() {
  return (
    <>
      {/* 30% Deep Forest Green Highlight Section */}
      <section id="craft" className="bg-[#17452F] py-16 text-[#F7F3EA] sm:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-6">
            <div className="relative overflow-hidden border border-[#B39458]/40 p-3">
              <img
                src="/images/craft-embroidery.jpg"
                alt="Master artisan hand-embroidering gold thread on forest cotton"
                className="aspect-[4/5] w-full object-cover"
              />
              <div className="absolute bottom-6 left-6 border border-[#B39458]/60 bg-[#103222]/90 px-4 py-2.5 backdrop-blur-xs">
                <p className="text-[9px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
                  Jaipur Artisan Collective
                </p>
                <p className="mt-0.5 text-xs text-[#F7F3EA]">
                  45+ minutes of hand needlework per crest
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#B39458]">
              The Trisheya Craft
            </p>
            <h2 className="font-editorial mt-3 text-4xl font-medium leading-[1.04] sm:text-5xl">
              The Art of Modern
              <br />
              <span className="italic text-[#B39458]">Hand Embroidery.</span>
            </h2>
            <p className="mt-6 max-w-lg text-sm leading-7 text-[#F7F3EA]/80">
              Every Trisheya piece begins with architectural proportion and comes alive through
              heritage detail. From the first metallic thread to the final bio-washed finish, we
              build garments meant to outlive fast-fashion cycles.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 border-t border-[#B39458]/25 pt-7 sm:grid-cols-2">
              <div className="border-l border-[#B39458] pl-4">
                <span className="text-xs font-bold tracking-[0.2em] text-[#B39458]">01</span>
                <h3 className="mt-1 text-sm font-semibold uppercase tracking-[0.14em]">
                  Thoughtful Proportion
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#F7F3EA]/70">
                  Engineered drop-shoulders and pleated drapes that flatter every frame.
                </p>
              </div>
              <div className="border-l border-[#B39458] pl-4">
                <span className="text-xs font-bold tracking-[0.2em] text-[#B39458]">02</span>
                <h3 className="mt-1 text-sm font-semibold uppercase tracking-[0.14em]">
                  Heirloom Stitchwork
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#F7F3EA]/70">
                  Tarnish-resistant antique gold & forest cotton threads locked for longevity.
                </p>
              </div>
            </div>

            <Link
              to="/shop"
              className="mt-9 inline-flex items-center gap-3 bg-[#B39458] px-7 py-4 text-[11px] font-bold uppercase tracking-[0.22em] text-[#103222] transition-colors hover:bg-[#CBB07A]"
            >
              <span>Explore the Collection</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Trisheya — 4 Pillars on Warm Ivory */}
      <section id="why-trisheya" className="border-b border-[#17452F]/12 bg-[#F7F3EA] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
                Why Choose Trisheya
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-medium text-[#17452F] sm:text-4xl">
                Luxury in Every Stitch.
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#17452F]/70">
              “Worn by whom it fits” — contemporary Indian craft built around individuality,
              tactile weight, and quiet confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.num}
                className="border border-[#B39458]/35 bg-[#F2ECE0] p-6 transition-colors hover:border-[#17452F]"
              >
                <span className="font-editorial text-3xl font-semibold text-[#B39458]">
                  {pillar.num}
                </span>
                <h3 className="mt-3 text-sm font-semibold uppercase tracking-[0.16em] text-[#17452F]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-xs leading-6 text-[#17452F]/75">{pillar.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
