import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, X, Sparkles, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatINR } from '../../utils/format';

export function CartDrawer() {
  const navigate = useNavigate();
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    subtotal,
    freeShippingProgress,
    amountToFreeShipping,
  } = useCart();

  if (!isDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
        onClick={closeDrawer}
      />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F7F3EA] text-[#17452F] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#B39458]/30 bg-[#17452F] px-6 py-5 text-[#F7F3EA]">
          <div className="flex items-center gap-3">
            <ShoppingBag className="h-5 w-5 text-[#B39458]" strokeWidth={1.6} />
            <h2 className="font-editorial text-2xl font-medium tracking-wide">Your Bag</h2>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Close bag"
            className="p-1 text-[#F7F3EA]/80 transition-colors hover:text-[#B39458]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free Shipping Progress Strip */}
        <div className="border-b border-[#17452F]/10 bg-[#EDE6D6]/75 px-6 py-3">
          <div className="flex items-center justify-between text-[11px] font-medium text-[#17452F]">
            {amountToFreeShipping === 0 ? (
              <span className="inline-flex items-center gap-1.5 text-[#17452F]">
                <Sparkles className="h-3.5 w-3.5 text-[#B39458]" />
                You’ve unlocked Complimentary Insured Shipping
              </span>
            ) : (
              <span>
                Add <strong className="font-semibold">{formatINR(amountToFreeShipping)}</strong> more
                for Free Shipping
              </span>
            )}
            <span className="text-[10px] text-[#B39458]">{freeShippingProgress}%</span>
          </div>
          <div className="mt-2 h-1 w-full overflow-hidden bg-[#17452F]/15">
            <div
              className="h-full bg-[#B39458] transition-all duration-500"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[#B39458]/40 bg-[#EDE6D6]">
                <ShoppingBag className="h-7 w-7 text-[#17452F]/70" strokeWidth={1.4} />
              </div>
              <h3 className="font-editorial mt-5 text-2xl font-medium text-[#17452F]">
                Your Atelier Bag is Empty
              </h3>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#17452F]/70">
                Explore small-batch hand-embroidered tees, boxy street shirts, and tailored co-ords.
              </p>
              <Link
                to="/shop"
                onClick={closeDrawer}
                className="mt-6 inline-flex items-center gap-2 bg-[#17452F] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F7F3EA] transition-colors hover:bg-[#103222]"
              >
                Explore Collection <ArrowRight className="h-3.5 w-3.5 text-[#B39458]" />
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-[#17452F]/12">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}-${item.colorName}`}
                  className="flex gap-4 py-4 first:pt-0"
                >
                  <Link
                    to={`/product/${item.product.slug}`}
                    onClick={closeDrawer}
                    className="h-28 w-22 shrink-0 overflow-hidden border border-[#17452F]/10 bg-[#EDE6D6]"
                  >
                    <img
                      src={item.image}
                      alt={item.product.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          to={`/product/${item.product.slug}`}
                          onClick={closeDrawer}
                          className="text-sm font-medium leading-snug text-[#17452F] hover:text-[#B39458]"
                        >
                          {item.product.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() =>
                            removeItem(item.product.id, item.size, item.colorName)
                          }
                          aria-label="Remove item"
                          className="text-[#17452F]/45 transition-colors hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-1 text-[11px] uppercase tracking-[0.14em] text-[#17452F]/65">
                        {item.colorName} • Size {item.size}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#17452F]/25 bg-[#F2ECE0]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.size, item.colorName, -1)
                          }
                          aria-label="Decrease quantity"
                          className="px-2.5 py-1 text-[#17452F] hover:bg-[#17452F] hover:text-[#F7F3EA]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-3 text-xs font-semibold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.size, item.colorName, 1)
                          }
                          aria-label="Increase quantity"
                          className="px-2.5 py-1 text-[#17452F] hover:bg-[#17452F] hover:text-[#F7F3EA]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-[#17452F]">
                        {formatINR(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#B39458]/30 bg-[#EDE6D6]/70 px-6 py-5">
            <div className="flex items-center justify-between text-sm">
              <span className="uppercase tracking-[0.18em] text-[#17452F]/75">Subtotal</span>
              <span className="text-lg font-semibold text-[#17452F]">
                {formatINR(subtotal)}
              </span>
            </div>
            <p className="mt-1 text-[11px] text-[#17452F]/65">
              Inclusive of GST. Promo codes (TRISHEYA10) applied at checkout.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  closeDrawer();
                  navigate('/cart');
                }}
                className="border border-[#17452F] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#17452F] transition-colors hover:bg-[#17452F]/10"
              >
                View Bag
              </button>
              <button
                type="button"
                onClick={() => {
                  closeDrawer();
                  navigate('/checkout');
                }}
                className="bg-[#17452F] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F7F3EA] transition-colors hover:bg-[#103222]"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
