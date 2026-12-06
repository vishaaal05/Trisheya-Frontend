import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Lock, ShieldCheck, Tag, Truck, Zap } from 'lucide-react';
import { createOrderApi, validatePromoApi } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { DeliverySpeed, Order, PaymentMethod, ShippingAddress } from '../types';
import { formatINR } from '../utils/format';

export function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const { user } = useAuth();

  const [address, setAddress] = useState<ShippingAddress>({
    fullName: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    pincode: '',
  });

  const [deliverySpeed, setDeliverySpeed] = useState<DeliverySpeed>('STANDARD');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{
    code: string;
    discount: number;
    label: string;
  } | null>(null);
  const [promoError, setPromoError] = useState<string | null>(null);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const discount = appliedPromo?.discount || 0;
  const standardFee = subtotal - discount >= 1999 ? 0 : 149;
  const shippingFee = deliverySpeed === 'EXPRESS' ? 199 : standardFee;
  const grandTotal = Math.max(0, subtotal - discount + shippingFee);

  const handleApplyPromo = async () => {
    if (!promoInput.trim()) return;
    setPromoError(null);
    try {
      const promo = await validatePromoApi(promoInput, subtotal);
      setAppliedPromo(promo);
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Invalid promo code';
      setPromoError(message);
      setAppliedPromo(null);
    }
  };

  const fillDemoAddress = () => {
    setAddress({
      fullName: user?.name || 'Aarav Sharma',
      email: user?.email || 'aarav@trisheya.in',
      phone: '9876543210',
      addressLine1: '42 Indiranagar 100 Feet Road',
      addressLine2: 'Near Atelier Courtyard',
      city: 'Bengaluru',
      state: 'Karnataka',
      pincode: '560038',
    });
  };

  const handlePlaceOrder = async (e: FormEvent) => {
    e.preventDefault();
    setOrderError(null);
    setSubmitting(true);
    try {
      const order = await createOrderApi({
        items: items.map((i) => ({
          productId: i.product.id,
          size: i.size,
          colorName: i.colorName,
          quantity: i.quantity,
        })),
        shippingAddress: address,
        paymentMethod,
        deliverySpeed,
        promoCode: appliedPromo?.code,
      });
      setConfirmedOrder(order);
      clearCart();
    } catch (err: unknown) {
      const message =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Please verify your shipping details and try again.';
      setOrderError(message);
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="min-h-[75vh] bg-[#F7F3EA] py-16">
        <div className="mx-auto max-w-2xl border border-[#B39458]/50 bg-[#F2ECE0] p-8 sm:p-12">
          <div className="flex items-center gap-3 text-[#17452F]">
            <CheckCircle2 className="h-8 w-8 text-[#B39458]" />
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
                Order Confirmed
              </p>
              <h1 className="font-editorial text-3xl font-medium sm:text-4xl">
                Thank you, {confirmedOrder.shippingAddress.fullName.split(' ')[0]}.
              </h1>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 border-y border-[#17452F]/15 py-5 text-xs">
            <div>
              <span className="text-[#17452F]/60">Order Number</span>
              <p className="mt-0.5 font-mono text-sm font-bold text-[#17452F]">
                {confirmedOrder.orderNumber}
              </p>
            </div>
            <div>
              <span className="text-[#17452F]/60">Estimated Delivery</span>
              <p className="mt-0.5 font-semibold text-[#17452F]">
                {confirmedOrder.estimatedDelivery}
              </p>
            </div>
            <div>
              <span className="text-[#17452F]/60">Payment Method</span>
              <p className="mt-0.5 font-semibold text-[#17452F]">
                {confirmedOrder.paymentMethod}
              </p>
            </div>
            <div>
              <span className="text-[#17452F]/60">Amount Paid</span>
              <p className="mt-0.5 font-semibold text-[#17452F]">
                {formatINR(confirmedOrder.total)}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {confirmedOrder.items.map((item) => (
              <div
                key={`${item.productId}-${item.size}`}
                className="flex items-center justify-between text-xs"
              >
                <span>
                  {item.name} ({item.size}, {item.colorName}) × {item.quantity}
                </span>
                <span className="font-semibold">{formatINR(item.lineTotal)}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="bg-[#17452F] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F7F3EA]"
            >
              Continue Shopping
            </Link>
            {user && (
              <Link
                to="/account"
                className="border border-[#17452F] px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#17452F]"
              >
                View My Orders
              </Link>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-24 text-center">
        <h1 className="font-editorial text-4xl text-[#17452F]">Your Bag is Empty</h1>
        <Link
          to="/shop"
          className="mt-6 inline-block bg-[#17452F] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#F7F3EA]"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#F7F3EA] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#B39458]/35 pb-6">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
              Trisheya Express Checkout
            </p>
            <h1 className="font-editorial mt-1 text-4xl font-medium text-[#17452F]">
              Complete Your Order
            </h1>
          </div>
          <button
            type="button"
            onClick={fillDemoAddress}
            className="border border-[#B39458] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#17452F] hover:bg-[#B39458]/15"
          >
            Fill Sample Address
          </button>
        </div>

        <form
          onSubmit={handlePlaceOrder}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12"
        >
          <div className="space-y-8 lg:col-span-7">
            {/* Shipping Details */}
            <section className="border border-[#17452F]/15 bg-[#F2ECE0] p-6">
              <h2 className="font-editorial text-2xl font-medium text-[#17452F]">
                1. Shipping Destination
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <input
                  required
                  placeholder="Full Name"
                  value={address.fullName}
                  onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                  className="border border-[#17452F]/20 bg-[#F7F3EA] px-4 py-3 text-xs focus:border-[#17452F] focus:outline-none"
                />
                <input
                  required
                  type="email"
                  placeholder="Email Address"
                  value={address.email}
                  onChange={(e) => setAddress({ ...address, email: e.target.value })}
                  className="border border-[#17452F]/20 bg-[#F7F3EA] px-4 py-3 text-xs focus:border-[#17452F] focus:outline-none"
                />
                <input
                  required
                  maxLength={10}
                  placeholder="10-digit Mobile Number"
                  value={address.phone}
                  onChange={(e) =>
                    setAddress({ ...address, phone: e.target.value.replace(/\D/g, '') })
                  }
                  className="border border-[#17452F]/20 bg-[#F7F3EA] px-4 py-3 text-xs focus:border-[#17452F] focus:outline-none"
                />
                <input
                  required
                  maxLength={6}
                  placeholder="6-digit Pincode"
                  value={address.pincode}
                  onChange={(e) =>
                    setAddress({ ...address, pincode: e.target.value.replace(/\D/g, '') })
                  }
                  className="border border-[#17452F]/20 bg-[#F7F3EA] px-4 py-3 text-xs focus:border-[#17452F] focus:outline-none"
                />
                <input
                  required
                  placeholder="Address Line 1 (House, Street)"
                  value={address.addressLine1}
                  onChange={(e) =>
                    setAddress({ ...address, addressLine1: e.target.value })
                  }
                  className="border border-[#17452F]/20 bg-[#F7F3EA] px-4 py-3 text-xs focus:border-[#17452F] focus:outline-none sm:col-span-2"
                />
                <input
                  placeholder="Landmark / Apartment (Optional)"
                  value={address.addressLine2}
                  onChange={(e) =>
                    setAddress({ ...address, addressLine2: e.target.value })
                  }
                  className="border border-[#17452F]/20 bg-[#F7F3EA] px-4 py-3 text-xs focus:border-[#17452F] focus:outline-none sm:col-span-2"
                />
                <input
                  required
                  placeholder="City"
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  className="border border-[#17452F]/20 bg-[#F7F3EA] px-4 py-3 text-xs focus:border-[#17452F] focus:outline-none"
                />
                <input
                  required
                  placeholder="State"
                  value={address.state}
                  onChange={(e) => setAddress({ ...address, state: e.target.value })}
                  className="border border-[#17452F]/20 bg-[#F7F3EA] px-4 py-3 text-xs focus:border-[#17452F] focus:outline-none"
                />
              </div>
            </section>

            {/* Delivery Method */}
            <section className="border border-[#17452F]/15 bg-[#F2ECE0] p-6">
              <h2 className="font-editorial text-2xl font-medium text-[#17452F]">
                2. Delivery Speed
              </h2>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setDeliverySpeed('STANDARD')}
                  className={`flex items-start gap-3 border p-4 text-left transition-colors ${
                    deliverySpeed === 'STANDARD'
                      ? 'border-[#17452F] bg-[#17452F] text-[#F7F3EA]'
                      : 'border-[#17452F]/20 bg-[#F7F3EA]'
                  }`}
                >
                  <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#B39458]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider">
                      Standard Insured
                    </p>
                    <p className="mt-1 text-[11px] opacity-80">
                      3–5 business days • {standardFee === 0 ? 'Free' : formatINR(149)}
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setDeliverySpeed('EXPRESS')}
                  className={`flex items-start gap-3 border p-4 text-left transition-colors ${
                    deliverySpeed === 'EXPRESS'
                      ? 'border-[#17452F] bg-[#17452F] text-[#F7F3EA]'
                      : 'border-[#17452F]/20 bg-[#F7F3EA]'
                  }`}
                >
                  <Zap className="mt-0.5 h-4 w-4 shrink-0 text-[#B39458]" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider">
                      Express Priority
                    </p>
                    <p className="mt-1 text-[11px] opacity-80">
                      1–2 business days • {formatINR(199)}
                    </p>
                  </div>
                </button>
              </div>
            </section>

            {/* Payment Method */}
            <section className="border border-[#17452F]/15 bg-[#F2ECE0] p-6">
              <h2 className="font-editorial text-2xl font-medium text-[#17452F]">
                3. Payment Mode
              </h2>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {(
                  [
                    { key: 'UPI', label: 'UPI / GPay' },
                    { key: 'CARD', label: 'Card' },
                    { key: 'COD', label: 'Cash on Delivery' },
                  ] as const
                ).map((m) => (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => setPaymentMethod(m.key)}
                    className={`border py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors ${
                      paymentMethod === m.key
                        ? 'border-[#17452F] bg-[#17452F] text-[#F7F3EA]'
                        : 'border-[#17452F]/20 bg-[#F7F3EA] text-[#17452F]'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </section>
          </div>

          {/* Right Summary */}
          <aside className="lg:col-span-5">
            <div className="sticky top-28 border border-[#B39458]/40 bg-[#F2ECE0] p-6">
              <h2 className="font-editorial text-2xl font-medium text-[#17452F]">
                Atelier Summary ({items.length})
              </h2>

              <div className="mt-4 max-h-64 space-y-3 overflow-y-auto border-b border-[#17452F]/15 pb-4">
                {items.map((item) => (
                  <div
                    key={`${item.product.id}-${item.size}-${item.colorName}`}
                    className="flex items-center justify-between gap-3 text-xs"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={item.image}
                        alt={item.product.name}
                        className="h-14 w-11 border border-[#17452F]/15 object-cover"
                      />
                      <div>
                        <p className="font-medium text-[#17452F]">{item.product.name}</p>
                        <p className="text-[11px] text-[#17452F]/65">
                          {item.colorName} • {item.size} × {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="font-semibold">
                      {formatINR(item.product.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Promo Code */}
              <div className="mt-4">
                <label className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#17452F]">
                  <Tag className="h-3.5 w-3.5 text-[#B39458]" /> Promo Code
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Try TRISHEYA10 or ATELIER15"
                    className="flex-1 border border-[#17452F]/20 bg-[#F7F3EA] px-3 py-2.5 text-xs uppercase focus:border-[#17452F] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="bg-[#17452F] px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F7F3EA]"
                  >
                    Apply
                  </button>
                </div>
                {appliedPromo && (
                  <p className="mt-2 text-xs font-medium text-[#17452F]">
                    ✓ {appliedPromo.code} applied (-{formatINR(appliedPromo.discount)})
                  </p>
                )}
                {promoError && <p className="mt-2 text-xs text-red-700">{promoError}</p>}
              </div>

              <div className="mt-5 space-y-2 border-t border-[#17452F]/15 pt-4 text-xs">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-[#93763E]">
                    <span>Atelier Discount</span>
                    <span>-{formatINR(discount)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span>{shippingFee === 0 ? 'Complimentary' : formatINR(shippingFee)}</span>
                </div>
                <div className="flex justify-between border-t border-[#17452F]/15 pt-3 text-base font-semibold">
                  <span>Total Payable</span>
                  <span>{formatINR(grandTotal)}</span>
                </div>
              </div>

              {orderError && (
                <p className="mt-4 border border-red-300 bg-red-50 p-3 text-xs text-red-800">
                  {orderError}
                </p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="mt-5 flex w-full items-center justify-center gap-2 bg-[#17452F] py-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#F7F3EA] transition-colors hover:bg-[#103222] disabled:opacity-60"
              >
                <Lock className="h-3.5 w-3.5 text-[#B39458]" />
                <span>{submitting ? 'Confirming Order...' : `Place Order • ${formatINR(grandTotal)}`}</span>
              </button>

              <p className="mt-3 flex items-center justify-center gap-1.5 text-[10px] text-[#17452F]/65">
                <ShieldCheck className="h-3.5 w-3.5 text-[#B39458]" />
                256-Bit Encrypted Checkout • 14-Day Easy Exchange
              </p>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}
