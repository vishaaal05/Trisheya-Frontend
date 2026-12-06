import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Zap } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { Product, SizeOption } from '../../types';
import { formatINR, getDiscountPercent } from '../../utils/format';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [hovered, setHovered] = useState(false);

  const { addToCart } = useCart();
  const { isWishlisted, toggleWishlist } = useAuth();

  const activeColor = product.colors[selectedColorIdx] || product.colors[0];
  const primaryImg = activeColor.images[0];
  const secondaryImg = activeColor.images[1] || primaryImg;
  const discount = getDiscountPercent(product.price, product.compareAtPrice);
  const wishlisted = isWishlisted(product.id);

  const handleQuickAdd = (e: React.MouseEvent, size: SizeOption) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, size, activeColor.name, 1, true);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    void toggleWishlist(product.id);
  };

  return (
    <article
      className="group flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-[3/4] overflow-hidden border border-[#17452F]/12 bg-[#F2ECE0]">
        <Link to={`/product/${product.slug}`} className="block h-full w-full">
          <img
            src={hovered && secondaryImg !== primaryImg ? secondaryImg : primaryImg}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </Link>

        {/* Top Badges & Wishlist */}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between">
          <div className="flex flex-col gap-1.5">
            {product.badge && (
              <span className="inline-block border border-[#B39458]/60 bg-[#17452F]/95 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.22em] text-[#B39458]">
                {product.badge}
              </span>
            )}
            {product.expressDelivery && (
              <span className="inline-flex items-center gap-1 bg-[#F7F3EA]/90 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#17452F]">
                <Zap className="h-2.5 w-2.5 text-[#B39458]" /> Express
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleWishlist}
            aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`pointer-events-auto flex h-8 w-8 items-center justify-center rounded-full border transition-all ${
              wishlisted
                ? 'border-[#17452F] bg-[#17452F] text-[#B39458]'
                : 'border-[#17452F]/15 bg-[#F7F3EA]/90 text-[#17452F] hover:border-[#B39458] hover:text-[#B39458]'
            }`}
          >
            <Heart
              className="h-4 w-4"
              strokeWidth={1.7}
              fill={wishlisted ? '#B39458' : 'none'}
            />
          </button>
        </div>

        {/* Snitch-style Quick Size Add Hover Overlay */}
        <div
          className={`absolute inset-x-0 bottom-0 border-t border-[#B39458]/40 bg-[#17452F]/95 px-3 py-2.5 backdrop-blur-xs transition-all duration-300 ${
            hovered ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
          }`}
        >
          <p className="mb-1.5 text-center text-[9px] font-semibold uppercase tracking-[0.24em] text-[#B39458]">
            Quick Add Size
          </p>
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {product.sizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={(e) => handleQuickAdd(e, size)}
                className="min-w-7 border border-[#B39458]/45 px-2 py-1 text-[10px] font-semibold text-[#F7F3EA] transition-colors hover:border-[#B39458] hover:bg-[#B39458] hover:text-[#103222]"
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-3 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#B39458]">
              {product.fit} • {product.gsm} GSM
            </span>
            {/* Color Swatches */}
            <div className="flex items-center gap-1.5">
              {product.colors.map((color, idx) => (
                <button
                  key={color.name}
                  type="button"
                  title={color.name}
                  onClick={() => setSelectedColorIdx(idx)}
                  aria-label={`Select color ${color.name}`}
                  className={`h-3.5 w-3.5 rounded-full border transition-transform ${
                    selectedColorIdx === idx
                      ? 'scale-110 border-[#17452F] ring-1 ring-[#B39458] ring-offset-1 ring-offset-[#F7F3EA]'
                      : 'border-[#17452F]/25'
                  }`}
                  style={{ backgroundColor: color.hex }}
                />
              ))}
            </div>
          </div>

          <Link
            to={`/product/${product.slug}`}
            className="mt-1.5 block text-sm font-medium text-[#17452F] transition-colors hover:text-[#B39458]"
          >
            {product.name}
          </Link>
        </div>

        <div className="mt-1.5 flex items-baseline gap-2">
          <span className="text-sm font-semibold text-[#17452F]">
            {formatINR(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-xs text-[#17452F]/45 line-through">
              {formatINR(product.compareAtPrice)}
            </span>
          )}
          {discount && (
            <span className="text-[10px] font-semibold uppercase tracking-wider text-[#B39458]">
              ({discount}% OFF)
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
