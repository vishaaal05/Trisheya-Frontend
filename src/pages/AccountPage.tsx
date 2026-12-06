import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, Package, User as UserIcon } from 'lucide-react';
import { fetchMyOrdersApi } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { Order } from '../types';
import { formatINR } from '../utils/format';

export function AccountPage() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
      return;
    }
    if (user) {
      fetchMyOrdersApi()
        .then(setOrders)
        .catch(() => setOrders([]));
    }
  }, [user, loading, navigate]);

  if (loading || !user) return null;

  return (
    <div className="min-h-[75vh] bg-[#F7F3EA] py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#B39458]/35 pb-6">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
              Atelier Member
            </p>
            <h1 className="font-editorial mt-1 text-4xl font-medium text-[#17452F]">
              {user.name}
            </h1>
            <p className="mt-1 text-xs text-[#17452F]/70">{user.email}</p>
          </div>
          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="inline-flex items-center gap-2 border border-[#17452F] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#17452F] hover:bg-[#17452F] hover:text-[#F7F3EA]"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="border border-[#17452F]/15 bg-[#F2ECE0] p-6">
              <div className="flex items-center gap-2.5 text-[#17452F]">
                <UserIcon className="h-4 w-4 text-[#B39458]" />
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em]">
                  Profile Summary
                </h2>
              </div>
              <dl className="mt-4 space-y-2.5 text-xs">
                <div>
                  <dt className="text-[#17452F]/60">Member Name</dt>
                  <dd className="font-medium">{user.name}</dd>
                </div>
                <div>
                  <dt className="text-[#17452F]/60">Email</dt>
                  <dd className="font-medium">{user.email}</dd>
                </div>
                {user.phone && (
                  <div>
                    <dt className="text-[#17452F]/60">Mobile</dt>
                    <dd className="font-medium">{user.phone}</dd>
                  </div>
                )}
              </dl>
              <Link
                to="/wishlist"
                className="mt-6 block border border-[#B39458] py-2.5 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-[#17452F] hover:bg-[#B39458]/15"
              >
                Saved Wishlist ({user.wishlist.length})
              </Link>
              {user.role === 'ADMIN' && (
                <Link
                  to="/admin"
                  className="mt-3 block bg-[#17452F] py-2.5 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B39458] hover:bg-[#103222]"
                >
                  Open Admin Studio
                </Link>
              )}
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="flex items-center gap-2.5">
              <Package className="h-4 w-4 text-[#B39458]" />
              <h2 className="font-editorial text-2xl font-medium text-[#17452F]">
                Order History
              </h2>
            </div>

            {orders.length === 0 ? (
              <div className="mt-4 border border-[#17452F]/15 bg-[#F2ECE0] p-8 text-center">
                <p className="text-xs text-[#17452F]/70">
                  You haven’t placed any orders yet.
                </p>
                <Link
                  to="/shop"
                  className="mt-4 inline-block bg-[#17452F] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F7F3EA]"
                >
                  Explore Drops
                </Link>
              </div>
            ) : (
              <div className="mt-4 space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="border border-[#B39458]/35 bg-[#F2ECE0] p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#17452F]/12 pb-3 text-xs">
                      <span className="font-mono font-bold text-[#17452F]">
                        {order.orderNumber}
                      </span>
                      <span className="bg-[#17452F] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#B39458]">
                        {order.status}
                      </span>
                      <span className="font-semibold">{formatINR(order.total)}</span>
                    </div>
                    <div className="mt-3 space-y-2 text-xs text-[#17452F]/80">
                      {order.items.map((item) => (
                        <p key={`${item.productId}-${item.size}`}>
                          {item.name} • {item.size} ({item.colorName}) × {item.quantity}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
