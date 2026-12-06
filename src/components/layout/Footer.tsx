import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Instagram, ShieldCheck } from 'lucide-react';
import { subscribeNewsletterApi } from '../../api/client';
import { BrandLogo } from '../common/BrandLogo';

export function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(
    null
  );
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await subscribeNewsletterApi(email);
      setStatus({ type: 'success', text: res.message });
      setEmail('');
    } catch {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="border-t border-[#B39458]/40 bg-[#17452F] text-[#F7F3EA]">
      {/* Newsletter Privilege Band */}
      <div className="border-b border-[#B39458]/25 bg-[#103222]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-5 py-12 sm:px-8 lg:grid-cols-12 lg:px-10">
          <div className="lg:col-span-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#B39458]">
              The Atelier Dispatch
            </p>
            <h3 className="font-editorial mt-2 text-3xl font-medium sm:text-4xl">
              Join the list. Receive 10% off your first embroidered piece.
            </h3>
            <p className="mt-2 text-xs text-[#F7F3EA]/70">
              Early access to small-batch drops, private studio previews, and seasonal craft notes.
            </p>
          </div>
          <div className="lg:col-span-6">
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 border border-[#B39458]/40 bg-[#17452F] px-4 py-3.5 text-sm text-[#F7F3EA] placeholder:text-[#F7F3EA]/45 focus:border-[#B39458] focus:outline-none"
              />
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 bg-[#B39458] px-7 py-3.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#103222] transition-colors hover:bg-[#CBB07A] disabled:opacity-60"
              >
                <span>{submitting ? 'Joining...' : 'Join Atelier'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>
            {status && (
              <p
                className={`mt-3 flex items-center gap-2 text-xs ${
                  status.type === 'success' ? 'text-[#B39458]' : 'text-red-300'
                }`}
              >
                {status.type === 'success' && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                <span>{status.text}</span>
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Main Sitemap */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 py-14 sm:grid-cols-2 sm:px-8 lg:grid-cols-12 lg:px-10">
        <div className="lg:col-span-4">
          <BrandLogo size="md" />
          <p className="mt-5 max-w-xs text-xs leading-6 text-[#F7F3EA]/75">
            Contemporary silhouettes shaped by heritage hand-embroidery, heavyweight Indian cottons,
            and effortless individuality.
          </p>
          <p className="mt-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
            Worn by whom it fits.
          </p>
        </div>

        <div className="lg:col-span-2">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
            Collections
          </p>
          <ul className="space-y-2.5 text-xs text-[#F7F3EA]/80">
            <li>
              <Link to="/shop?newArrival=true" className="hover:text-[#B39458]">
                New Arrivals
              </Link>
            </li>
            <li>
              <Link to="/shop?gender=men" className="hover:text-[#B39458]">
                Men’s Edit
              </Link>
            </li>
            <li>
              <Link to="/shop?gender=women" className="hover:text-[#B39458]">
                Women’s Edit
              </Link>
            </li>
            <li>
              <Link to="/shop?category=co-ords" className="hover:text-[#B39458]">
                Signature Co-ords
              </Link>
            </li>
            <li>
              <Link to="/shop?category=oversized-tees" className="hover:text-[#B39458]">
                Oversized Tees
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
            Client Concierge
          </p>
          <ul className="space-y-2.5 text-xs text-[#F7F3EA]/80">
            <li>
              <Link to="/account" className="hover:text-[#B39458]">
                My Account & Orders
              </Link>
            </li>
            <li>
              <Link to="/wishlist" className="hover:text-[#B39458]">
                Saved Wishlist
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-[#B39458]">
                Shopping Bag
              </Link>
            </li>
            <li>
              <a href="/#craft" className="hover:text-[#B39458]">
                Embroidery & Fabric Care
              </a>
            </li>
            <li>
              <a href="/#why-trisheya" className="hover:text-[#B39458]">
                14-Day Easy Exchanges
              </a>
            </li>
            <li>
              <Link to="/admin/login" className="text-[#B39458] hover:underline">
                Admin Studio
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
            Atelier & Origins
          </p>
          <p className="text-xs leading-6 text-[#F7F3EA]/75">
            Designed in Bengaluru & hand-embroidered with master artisan collectives in Jaipur.
          </p>
          <div className="mt-5 flex items-center gap-3 text-xs text-[#B39458]">
            <ShieldCheck className="h-4 w-4" />
            <span>100% Authentic Small-Batch Craft</span>
          </div>
          <div className="mt-5 flex items-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="inline-flex h-9 w-9 items-center justify-center border border-[#B39458]/40 text-[#B39458] transition-colors hover:bg-[#B39458] hover:text-[#103222]"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <span className="text-[10px] uppercase tracking-[0.22em] text-[#F7F3EA]/65">
              @trisheya.atelier
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Payment Bar */}
      <div className="border-t border-[#B39458]/20 bg-[#103222] px-5 py-5 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-[11px] text-[#F7F3EA]/65 sm:flex-row">
          <p>© {new Date().getFullYear()} Trisheya Atelier. All rights reserved. Made in India.</p>
          <div className="flex flex-wrap items-center gap-2">
            {['UPI', 'VISA', 'MASTERCARD', 'RUPAY', 'COD'].map((method) => (
              <span
                key={method}
                className="border border-[#B39458]/30 px-2.5 py-0.5 text-[9px] font-semibold tracking-[0.18em] text-[#B39458]"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
