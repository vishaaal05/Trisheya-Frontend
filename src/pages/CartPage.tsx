import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShoppingBag, Sparkles, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatINR } from '../utils/format';

export function CartPage() {
  const navigate = useNavigate();
  const {
    items,
    updateQuantity,
    removeItem,
    subtotal,
    amountToFreeShipping,
    freeShippingProgress,
  } = useCart();

  return (
    <div className="min-h-[75vh] bg-[#F7F3EA] py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="border-b border-[#B39458]/35 pb-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
            Trisheya Atelier
          </p>
          <h1 className="font-editorial mt-2 text-4xl font-medium text-[#17452F] sm:text-5xl">
            Shopping Bag
          </h1>
        </div>

        {items.length === 0 ? (
          <div className="mt-12 border border-[#B39458]/30 bg-[#F2ECE0] p-12 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-[#B39458]" strokeWidth={1.4} />
            <h2 className="font-editorial mt-4 text-3xl text-[#17452F]">
              Your shopping bag is currently empty
            </h2>
            <p className="mt-2 text-xs text-[#17452F]/70">
              Discover small-batch embroidered essentials tailored for effortless everyday luxury.
            </p>
            <Link
              to="/shop"
              className="mt-6 inline-flex items-center gap-2 bg-[#17452F] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#F7F3EA]"
            >
              Browse Collection <ArrowRight className="h-4 w-4 text-[#B39458]" />
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="divide-y divide-[#17452F]/15 lg:col-span-8">
              {items.map((item) => (
                <div
                  key={`${item.product.id}-${item.size}-${item.colorName}`}
                  className="flex gap-5 py-6 first:pt-0"
                >
                  <Link
                    to={`/product/${item.product.slug}`}
                    className="h-36 w-28 shrink-0 overflow-hidden border border-[#17452F]/15 bg-[#EDE6D6]"
                  >
                    <img
                      src={item.image}
                      alt={item.product.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <Link
                          to={`/product/${item.product.slug}`}
                          className="font-editorial text-2xl font-medium text-[#17452F] hover:text-[#B39458]"
                        >
                          {item.product.name}
                        </Link>
                        <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#17452F]/65">
                          {item.colorName} • Size {item.size} • {item.product.fit}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          removeItem(item.product.id, item.size, item.colorName)
                        }
                        aria-label="Remove item"
                        className="text-[#17452F]/45 hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#17452F]/25 bg-[#F2ECE0]">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.size, item.colorName, -1)
                          }
                          className="px-3 py-1.5 hover:bg-[#17452F] hover:text-[#F7F3EA]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="px-4 text-xs font-semibold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.product.id, item.size, item.colorName, 1)
                          }
                          className="px-3 py-1.5 hover:bg-[#17452F] hover:text-[#F7F3EA]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <span className="text-base font-semibold text-[#17452F]">
                        {formatINR(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="lg:col-span-4">
              <div className="border border-[#B39458]/40 bg-[#F2ECE0] p-6">
                <h2 className="font-editorial text-2xl font-medium text-[#17452F]">
                  Order Summary
                </h2>

                <div className="mt-4 border border-[#17452F]/15 bg-[#F7F3EA] p-3">
                  <div className="flex items-center justify-between text-[11px]">
                    {amountToFreeShipping === 0 ? (
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#17452F]">
                        <Sparkles className="h-3.5 w-3.5 text-[#B39458]" /> Free Shipping Unlocked
                      </span>
                    ) : (
                      <span>
                        Add <strong>{formatINR(amountToFreeShipping)}</strong> for Free Shipping
                      </span>
                    )}
                  </div>
                  <div className="mt-2 h-1 bg-[#17452F]/15">
                    <div
                      className="h-full bg-[#B39458]"
                      style={{ width: `${freeShippingProgress}%` }}
                    />
                  </div>
                </div>

                <div className="mt-5 space-y-2.5 border-t border-[#17452F]/15 pt-4 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#17452F]/75">Subtotal</span>
                    <span className="font-semibold">{formatINR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#17452F]/75">Estimated Shipping</span>
                    <span className="font-semibold">
                      {amountToFreeShipping === 0 ? 'Complimentary' : formatINR(149)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#17452F]/15 pt-3 text-base font-semibold">
                    <span>Estimated Total</span>
                    <span>
                      {formatINR(subtotal + (amountToFreeShipping === 0 ? 0 : 149))}
                    </span>
                  </div>
                </div>

                <p className="mt-3 text-[11px] text-[#17452F]/65">
                  Apply <strong className="text-[#17452F]">TRISHEYA10</strong> or{' '}
                  <strong className="text-[#17452F]">ATELIER15</strong> at checkout.
                </p>

                <button
                  type="button"
                  onClick={() => navigate('/checkout')}
                  className="mt-5 flex w-full items-center justify-center gap-2 bg-[#17452F] py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#F7F3EA] transition-colors hover:bg-[#103222]"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="h-4 w-4 text-[#B39458]" />
                </button>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
