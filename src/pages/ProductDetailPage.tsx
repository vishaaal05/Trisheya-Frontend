import { FormEvent, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Check,
  ChevronDown,
  Heart,
  Ruler,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
  Zap,
} from 'lucide-react';
import { checkPincode, fetchProductBySlug } from '../api/client';
import { ProductCard } from '../components/product/ProductCard';
import { SizeGuideModal } from '../components/product/SizeGuideModal';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Product, SizeOption } from '../types';
import { CATEGORY_LABELS, formatINR, getDiscountPercent } from '../utils/format';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);
  const [related, setRelated] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<SizeOption | null>(null);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<'fabric' | 'craft' | 'care'>('fabric');

  const [pincode, setPincode] = useState('');
  const [deliveryResult, setDeliveryResult] = useState<string | null>(null);
  const [deliveryError, setDeliveryError] = useState<string | null>(null);

  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useAuth();

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    fetchProductBySlug(slug)
      .then((res) => {
        setProduct(res.product);
        setRelated(res.related);
        setSelectedColorIdx(0);
        setSelectedImageIdx(0);
        setSelectedSize(
          res.product.sizes.includes('M') ? 'M' : res.product.sizes[0]
        );
      })
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="aspect-[3/4] animate-pulse bg-[#EDE6D6] lg:col-span-7" />
          <div className="space-y-4 lg:col-span-5">
            <div className="h-8 w-3/4 animate-pulse bg-[#EDE6D6]" />
            <div className="h-6 w-1/3 animate-pulse bg-[#EDE6D6]" />
            <div className="h-32 w-full animate-pulse bg-[#EDE6D6]" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center">
        <h1 className="font-editorial text-4xl text-[#17452F]">Piece Not Found</h1>
        <p className="mt-3 text-sm text-[#17452F]/70">
          This limited batch garment may have sold out or moved.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-block bg-[#17452F] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F7F3EA]"
        >
          Back to Collection
        </Link>
      </div>
    );
  }

  const activeColor = product.colors[selectedColorIdx] || product.colors[0];
  const images = activeColor.images;
  const activeImage = images[selectedImageIdx] || images[0];
  const discount = getDiscountPercent(product.price, product.compareAtPrice);
  const stockCount = selectedSize ? product.stockBySize[selectedSize] ?? 5 : 5;
  const wishlisted = isWishlisted(product.id);

  const handlePincodeSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setDeliveryError(null);
    setDeliveryResult(null);
    try {
      const res = await checkPincode(pincode);
      setDeliveryResult(`Est. Delivery: ${res.estimatedDays} • Cash on Delivery available`);
    } catch {
      setDeliveryError('Enter a valid 6-digit Indian pincode (e.g. 560001).');
    }
  };

  const handleAdd = (buyNow = false) => {
    if (!selectedSize) return;
    addToCart(product, selectedSize, activeColor.name, 1, !buyNow);
    if (buyNow) {
      navigate('/checkout');
    }
  };

  return (
    <div className="bg-[#F7F3EA] pb-20 pt-6 sm:pt-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Breadcrumbs */}
        <nav className="mb-6 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[#17452F]/60">
          <Link to="/" className="hover:text-[#17452F]">
            Home
          </Link>
          <span>/</span>
          <Link to={`/shop?gender=${product.gender}`} className="hover:text-[#17452F]">
            {product.gender}
          </Link>
          <span>/</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-[#17452F]">
            {CATEGORY_LABELS[product.category] || product.category}
          </Link>
          <span>/</span>
          <span className="truncate text-[#B39458]">{product.name}</span>
        </nav>

        {/* Main PDP Grid */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left Gallery */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
              <div className="order-2 flex gap-3 sm:order-1 sm:col-span-2 sm:flex-col">
                {images.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    className={`aspect-[3/4] w-20 overflow-hidden border transition-all sm:w-full ${
                      selectedImageIdx === idx
                        ? 'border-[#17452F] ring-1 ring-[#B39458]'
                        : 'border-[#17452F]/15 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.name} view ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>

              <div className="order-1 aspect-[3/4] overflow-hidden border border-[#17452F]/15 bg-[#F2ECE0] sm:order-2 sm:col-span-10">
                <img
                  src={activeImage}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Purchase Architecture */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 space-y-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
                    {product.badge || 'TRISHEYA ATELIER'} • {product.fit} Fit
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#17452F]">
                    <Star className="h-3.5 w-3.5 fill-[#B39458] text-[#B39458]" />
                    {product.rating} ({product.reviewCount})
                  </span>
                </div>

                <h1 className="font-editorial mt-2 text-3xl font-medium text-[#17452F] sm:text-4xl">
                  {product.name}
                </h1>
                <p className="mt-1 text-xs text-[#17452F]/70">{product.subtitle}</p>

                <div className="mt-4 flex items-baseline gap-3">
                  <span className="text-2xl font-semibold text-[#17452F]">
                    {formatINR(product.price)}
                  </span>
                  {product.compareAtPrice && (
                    <span className="text-sm text-[#17452F]/45 line-through">
                      {formatINR(product.compareAtPrice)}
                    </span>
                  )}
                  {discount && (
                    <span className="bg-[#17452F] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B39458]">
                      Save {discount}%
                    </span>
                  )}
                </div>
                <p className="mt-1 text-[11px] text-[#17452F]/60">Inclusive of all taxes</p>
              </div>

              {/* Color Selector */}
              <div className="border-t border-[#17452F]/12 pt-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#17452F]">
                  Color: <span className="text-[#B39458]">{activeColor.name}</span>
                </p>
                <div className="mt-3 flex items-center gap-3">
                  {product.colors.map((c, idx) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => {
                        setSelectedColorIdx(idx);
                        setSelectedImageIdx(0);
                      }}
                      aria-label={`Color ${c.name}`}
                      className={`h-8 w-8 rounded-full border transition-transform ${
                        selectedColorIdx === idx
                          ? 'scale-110 border-[#17452F] ring-2 ring-[#B39458] ring-offset-2 ring-offset-[#F7F3EA]'
                          : 'border-[#17452F]/25'
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selector */}
              <div className="border-t border-[#17452F]/12 pt-5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#17452F]">
                    Select Size
                  </span>
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(true)}
                    className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#B39458] hover:underline"
                  >
                    <Ruler className="h-3.5 w-3.5" /> Size Guide
                  </button>
                </div>

                <div className="mt-3 grid grid-cols-5 gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`border py-3 text-xs font-semibold transition-colors ${
                        selectedSize === size
                          ? 'border-[#17452F] bg-[#17452F] text-[#F7F3EA]'
                          : 'border-[#17452F]/25 bg-[#F2ECE0] text-[#17452F] hover:border-[#B39458]'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>

                {stockCount <= 4 && (
                  <p className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#93763E]">
                    <Sparkles className="h-3.5 w-3.5 text-[#B39458]" />
                    Small-batch alert: Only {stockCount} left in size {selectedSize}
                  </p>
                )}
              </div>

              {/* Primary CTAs */}
              <div className="space-y-3 pt-1">
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => handleAdd(false)}
                    className="flex-1 bg-[#17452F] py-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#F7F3EA] transition-colors hover:bg-[#103222]"
                  >
                    Add to Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => void toggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                    className={`flex w-14 items-center justify-center border transition-colors ${
                      wishlisted
                        ? 'border-[#17452F] bg-[#17452F] text-[#B39458]'
                        : 'border-[#17452F]/30 bg-[#F2ECE0] text-[#17452F] hover:border-[#B39458]'
                    }`}
                  >
                    <Heart
                      className="h-5 w-5"
                      fill={wishlisted ? '#B39458' : 'none'}
                    />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleAdd(true)}
                  className="w-full border border-[#B39458] bg-[#B39458]/15 py-3.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#17452F] transition-colors hover:bg-[#B39458] hover:text-[#103222]"
                >
                  Buy It Now • Express Checkout
                </button>
              </div>

              {/* Pincode Delivery Checker */}
              <div className="border border-[#17452F]/15 bg-[#F2ECE0] p-4">
                <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#17452F]">
                  <Truck className="h-3.5 w-3.5 text-[#B39458]" /> Check Delivery & Express Availability
                </p>
                <form onSubmit={handlePincodeSubmit} className="mt-2.5 flex gap-2">
                  <input
                    type="text"
                    maxLength={6}
                    value={pincode}
                    onChange={(e) => setPincode(e.target.value.replace(/\D/g, ''))}
                    placeholder="Enter 6-digit pincode (e.g. 560001)"
                    className="flex-1 border border-[#17452F]/20 bg-[#F7F3EA] px-3 py-2 text-xs text-[#17452F] focus:border-[#17452F] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="bg-[#17452F] px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F7F3EA]"
                  >
                    Check
                  </button>
                </form>
                {deliveryResult && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#17452F]">
                    <Check className="h-3.5 w-3.5 text-[#B39458]" /> {deliveryResult}
                  </p>
                )}
                {deliveryError && (
                  <p className="mt-2 text-xs text-red-700">{deliveryError}</p>
                )}
              </div>

              {/* Accordions */}
              <div className="divide-y divide-[#17452F]/15 border-y border-[#17452F]/15">
                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordion(openAccordion === 'fabric' ? 'craft' : 'fabric')
                    }
                    className="flex w-full items-center justify-between py-4 text-left text-xs font-semibold uppercase tracking-[0.2em]"
                  >
                    <span>Description & Fabric Spec</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openAccordion === 'fabric' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openAccordion === 'fabric' && (
                    <div className="pb-4 text-xs leading-6 text-[#17452F]/80">
                      <p>{product.description}</p>
                      <p className="mt-2 font-semibold text-[#17452F]">
                        Composition: {product.fabric} ({product.gsm} GSM)
                      </p>
                    </div>
                  )}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordion(openAccordion === 'craft' ? 'care' : 'craft')
                    }
                    className="flex w-full items-center justify-between py-4 text-left text-xs font-semibold uppercase tracking-[0.2em]"
                  >
                    <span>The Artisan Craft Story</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openAccordion === 'craft' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openAccordion === 'craft' && (
                    <p className="pb-4 text-xs leading-6 text-[#17452F]/80">
                      {product.craftStory}
                    </p>
                  )}
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() =>
                      setOpenAccordion(openAccordion === 'care' ? 'fabric' : 'care')
                    }
                    className="flex w-full items-center justify-between py-4 text-left text-xs font-semibold uppercase tracking-[0.2em]"
                  >
                    <span>Care & 14-Day Exchange</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        openAccordion === 'care' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openAccordion === 'care' && (
                    <ul className="list-disc space-y-1 pb-4 pl-4 text-xs leading-6 text-[#17452F]/80">
                      {product.careInstructions.map((line) => (
                        <li key={line}>{line}</li>
                      ))}
                      <li>14-day complimentary size exchanges across India.</li>
                    </ul>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-[11px] text-[#17452F]/75">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#B39458]" />
                  <span>Handcrafted in India</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-[#B39458]" />
                  <span>Insured Express Shipping</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-20 border-t border-[#B39458]/30 pt-14">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
              You May Also Like
            </p>
            <h2 className="font-editorial mt-1 text-3xl font-medium text-[#17452F]">
              Pair With Your Silhouette
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-5 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>

      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
        fit={product.fit}
      />
    </div>
  );
}
