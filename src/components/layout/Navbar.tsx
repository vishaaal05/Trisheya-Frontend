import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, User, X, ArrowUpRight } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { BrandLogo } from '../common/BrandLogo';

interface NavbarProps {
  onOpenSearch: () => void;
}

const MEGA_MENU_DATA: Record<
  string,
  {
    title: string;
    links: { label: string; to: string }[];
    highlight: { title: string; subtitle: string; image: string; to: string };
  }
> = {
  men: {
    title: 'Men’s Atelier',
    links: [
      { label: 'All Men’s Apparel', to: '/shop?gender=men' },
      { label: '260 GSM Oversized Tees', to: '/shop?gender=men&category=oversized-tees' },
      { label: 'Embroidered Street Shirts', to: '/shop?gender=men&category=embroidered-shirts' },
      { label: 'Signature Co-ord Sets', to: '/shop?gender=men&category=co-ords' },
      { label: 'Structured Overshirts & Layers', to: '/shop?gender=men&category=layers' },
    ],
    highlight: {
      title: 'The Architectural Street Edit',
      subtitle: 'Deep Forest canvas & antique zari stitchwork.',
      image: '/images/promo-men.jpg',
      to: '/shop?gender=men',
    },
  },
  women: {
    title: 'Women’s Atelier',
    links: [
      { label: 'All Women’s Apparel', to: '/shop?gender=women' },
      { label: 'Ivory Resort Co-ords', to: '/shop?gender=women&category=co-ords' },
      { label: 'Botanical Oversized Tees', to: '/shop?gender=women&category=oversized-tees' },
      { label: 'Modal-Silk Embroidered Shirts', to: '/shop?gender=women&category=embroidered-shirts' },
      { label: 'Tailored Linen Bottoms', to: '/shop?gender=women&category=bottoms' },
    ],
    highlight: {
      title: 'Ivory Heritage Resort',
      subtitle: 'Breathable weaves with hand-sketched floral embroidery.',
      image: '/images/promo-women.jpg',
      to: '/shop?gender=women',
    },
  },
  new: {
    title: 'New Season Drops',
    links: [
      { label: 'All New Arrivals', to: '/shop?newArrival=true' },
      { label: 'Limited Batch Capsules', to: '/shop?sort=newest' },
      { label: 'Express Dispatch Ready', to: '/shop?express=true' },
      { label: 'Shop The Lookbooks', to: '/#lookbook' },
    ],
    highlight: {
      title: 'Small-Batch Drop 04',
      subtitle: 'Numbered hand-embroidered releases crafted in India.',
      image: '/images/craft-embroidery.jpg',
      to: '/shop?newArrival=true',
    },
  },
};

export function Navbar({ onOpenSearch }: NavbarProps) {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { itemCount, openDrawer } = useCart();
  const { user, guestWishlist } = useAuth();

  const wishlistCount = user ? user.wishlist.length : guestWishlist.length;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  const solidHeader = !isHome || scrolled || Boolean(activeMenu);

  return (
    <header
      onMouseLeave={() => setActiveMenu(null)}
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        solidHeader
          ? 'bg-[#17452F] border-b border-[#B39458]/30 shadow-md'
          : 'bg-[#17452F]/95 backdrop-blur-md border-b border-[#B39458]/20'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-10">
        {/* Mobile menu trigger */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            className="p-1.5 text-[#F7F3EA] transition-colors hover:text-[#B39458]"
          >
            <Menu className="h-6 w-6" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search products"
            className="p-1.5 text-[#F7F3EA] transition-colors hover:text-[#B39458]"
          >
            <Search className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        {/* Desktop Left Navigation */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          <div onMouseEnter={() => setActiveMenu('new')}>
            <Link
              to="/shop?newArrival=true"
              className="group relative py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F7F3EA] transition-colors hover:text-[#B39458]"
            >
              New Drops
              <span className="absolute bottom-0 left-0 h-px w-0 bg-[#B39458] transition-all duration-300 group-hover:w-full" />
            </Link>
          </div>
          <div onMouseEnter={() => setActiveMenu('men')}>
            <Link
              to="/shop?gender=men"
              className="group relative py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F7F3EA] transition-colors hover:text-[#B39458]"
            >
              Men
              <span className="absolute bottom-0 left-0 h-px w-0 bg-[#B39458] transition-all duration-300 group-hover:w-full" />
            </Link>
          </div>
          <div onMouseEnter={() => setActiveMenu('women')}>
            <Link
              to="/shop?gender=women"
              className="group relative py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F7F3EA] transition-colors hover:text-[#B39458]"
            >
              Women
              <span className="absolute bottom-0 left-0 h-px w-0 bg-[#B39458] transition-all duration-300 group-hover:w-full" />
            </Link>
          </div>
          <Link
            to="/shop?category=co-ords"
            onMouseEnter={() => setActiveMenu(null)}
            className="group relative py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F7F3EA] transition-colors hover:text-[#B39458]"
          >
            Co-ords
            <span className="absolute bottom-0 left-0 h-px w-0 bg-[#B39458] transition-all duration-300 group-hover:w-full" />
          </Link>
          <a
            href="/#craft"
            onMouseEnter={() => setActiveMenu(null)}
            className="group relative py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F7F3EA] transition-colors hover:text-[#B39458]"
          >
            Atelier Craft
            <span className="absolute bottom-0 left-0 h-px w-0 bg-[#B39458] transition-all duration-300 group-hover:w-full" />
          </a>
        </nav>

        {/* Center Brand Wordmark */}
        <Link to="/" aria-label="Trisheya Home" className="transition-opacity hover:opacity-90">
          <BrandLogo size="sm" />
        </Link>

        {/* Right Utility Actions */}
        <div className="flex items-center gap-4 sm:gap-5 text-[#F7F3EA]">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search catalog"
            className="hidden items-center gap-2 rounded-full border border-[#B39458]/35 bg-[#103222]/70 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#F7F3EA]/85 transition-all hover:border-[#B39458] hover:text-[#B39458] lg:flex"
          >
            <Search className="h-3.5 w-3.5 text-[#B39458]" strokeWidth={1.6} />
            <span>Search</span>
          </button>

          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative p-1 transition-colors hover:text-[#B39458]"
          >
            <Heart className="h-5 w-5" strokeWidth={1.5} />
            {wishlistCount > 0 && (
              <span className="absolute -right-1.5 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B39458] px-1 text-[9px] font-bold text-[#103222]">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to={user ? '/account' : '/login'}
            aria-label={user ? 'My Account' : 'Sign In'}
            className="hidden items-center gap-1.5 p-1 text-xs transition-colors hover:text-[#B39458] sm:flex"
          >
            <User className="h-5 w-5" strokeWidth={1.5} />
            {user && (
              <span className="hidden text-[10px] uppercase tracking-[0.16em] text-[#B39458] xl:inline">
                {user.name.split(' ')[0]}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openDrawer}
            aria-label="Open shopping bag"
            className="relative flex items-center gap-1.5 p-1 transition-colors hover:text-[#B39458]"
          >
            <ShoppingBag className="h-5 w-5" strokeWidth={1.5} />
            {itemCount > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#B39458] px-1.5 text-[10px] font-bold text-[#103222]">
                {itemCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu Dropdown */}
      {activeMenu && MEGA_MENU_DATA[activeMenu] && (
        <div className="hidden border-t border-[#B39458]/25 bg-[#17452F] shadow-2xl lg:block">
          <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-10 py-8">
            <div className="col-span-5 flex flex-col justify-between">
              <div>
                <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
                  {MEGA_MENU_DATA[activeMenu].title}
                </p>
                <ul className="space-y-3">
                  {MEGA_MENU_DATA[activeMenu].links.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="group inline-flex items-center gap-2 text-sm text-[#F7F3EA]/90 transition-colors hover:text-[#B39458]"
                      >
                        <span>{item.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-6 text-[10px] uppercase tracking-[0.22em] text-[#F7F3EA]/55">
                Small-batch hand-embroidered silhouettes • Made in India
              </p>
            </div>

            <div className="col-span-7 flex justify-end">
              <Link
                to={MEGA_MENU_DATA[activeMenu].highlight.to}
                className="group flex w-full max-w-md overflow-hidden border border-[#B39458]/30 bg-[#103222]"
              >
                <div className="h-52 w-44 shrink-0 overflow-hidden">
                  <img
                    src={MEGA_MENU_DATA[activeMenu].highlight.image}
                    alt={MEGA_MENU_DATA[activeMenu].highlight.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-center p-6">
                  <span className="text-[9px] uppercase tracking-[0.28em] text-[#B39458]">
                    Featured Edit
                  </span>
                  <h4 className="font-editorial mt-2 text-2xl font-medium text-[#F7F3EA]">
                    {MEGA_MENU_DATA[activeMenu].highlight.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#F7F3EA]/75">
                    {MEGA_MENU_DATA[activeMenu].highlight.subtitle}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B39458]">
                    Explore Now <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 flex h-full w-[86%] max-w-sm flex-col bg-[#F7F3EA] text-[#17452F] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#B39458]/30 bg-[#17452F] px-6 py-5">
              <BrandLogo size="sm" />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="p-1 text-[#F7F3EA] hover:text-[#B39458]"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-8">
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
                Collections
              </p>
              <div className="flex flex-col divide-y divide-[#17452F]/12">
                {[
                  { label: 'New Arrivals', to: '/shop?newArrival=true' },
                  { label: 'Men’s Apparel', to: '/shop?gender=men' },
                  { label: 'Women’s Apparel', to: '/shop?gender=women' },
                  { label: 'Co-ord Sets', to: '/shop?category=co-ords' },
                  { label: 'All Pieces', to: '/shop' },
                ].map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="flex items-center justify-between py-4 font-editorial text-2xl font-medium text-[#17452F] hover:text-[#B39458]"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-[#B39458]" />
                  </Link>
                ))}
              </div>

              <div className="mt-8 border-t border-[#B39458]/30 pt-6">
                <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
                  Your Atelier
                </p>
                <div className="space-y-3 text-sm font-medium uppercase tracking-[0.16em]">
                  <Link
                    to={user ? '/account' : '/login'}
                    className="flex items-center gap-3 py-1.5 hover:text-[#B39458]"
                  >
                    <User className="h-4 w-4 text-[#B39458]" />
                    <span>{user ? `Account (${user.name.split(' ')[0]})` : 'Sign In / Join'}</span>
                  </Link>
                  <Link
                    to="/wishlist"
                    className="flex items-center gap-3 py-1.5 hover:text-[#B39458]"
                  >
                    <Heart className="h-4 w-4 text-[#B39458]" />
                    <span>Wishlist ({wishlistCount})</span>
                  </Link>
                  <Link
                    to="/cart"
                    className="flex items-center gap-3 py-1.5 hover:text-[#B39458]"
                  >
                    <ShoppingBag className="h-4 w-4 text-[#B39458]" />
                    <span>Shopping Bag ({itemCount})</span>
                  </Link>
                </div>
              </div>
            </div>

            <div className="border-t border-[#B39458]/25 bg-[#EDE6D6] px-6 py-4 text-[10px] uppercase tracking-[0.24em] text-[#17452F]/75">
              Worn by whom it fits. • Made in India
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
