import { FormEvent, useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Package,
  Pencil,
  Plus,
  Search,
  ShoppingBag,
  Tag,
  Trash2,
  Users,
} from 'lucide-react';
import {
  createAdminPromo,
  deleteAdminProduct,
  fetchAdminOrders,
  fetchAdminProducts,
  fetchAdminPromos,
  fetchAdminStats,
  toggleAdminPromo,
  updateAdminOrderStatus,
} from '../../api/admin';
import { ProductFormModal } from '../../components/admin/ProductFormModal';
import { BrandLogo } from '../../components/common/BrandLogo';
import { useAuth } from '../../context/AuthContext';
import { AdminProduct, AdminPromo, AdminStatsResponse, Order } from '../../types';
import { CATEGORY_LABELS, formatINR } from '../../utils/format';

type AdminTab = 'overview' | 'products' | 'orders' | 'promos';

const ORDER_STATUSES = ['CONFIRMED', 'CRAFTING', 'DISPATCHED', 'DELIVERED'] as const;

export function AdminDashboardPage() {
  const { user, loading: authLoading, logout } = useAuth();
  const navigate = useNavigate();

  const [tab, setTab] = useState<AdminTab>('products');
  const [stats, setStats] = useState<AdminStatsResponse | null>(null);
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [promos, setPromos] = useState<AdminPromo[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<AdminProduct | null>(null);
  const [bannerMessage, setBannerMessage] = useState<string | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  // New promo form state
  const [promoCode, setPromoCode] = useState('');
  const [promoDiscount, setPromoDiscount] = useState(10);
  const [promoMinOrder, setPromoMinOrder] = useState(999);
  const [promoLabel, setPromoLabel] = useState('');

  const loadAll = useCallback(async () => {
    try {
      const [statsRes, productsRes, ordersRes, promosRes] = await Promise.all([
        fetchAdminStats(),
        fetchAdminProducts(),
        fetchAdminOrders(),
        fetchAdminPromos(),
      ]);
      setStats(statsRes);
      setProducts(productsRes);
      setOrders(ordersRes);
      setPromos(promosRes);
    } catch {
      setErrorBanner('Failed to load admin data from PostgreSQL.');
    }
  }, []);

  useEffect(() => {
    if (authLoading) return;
    if (!user || user.role !== 'ADMIN') {
      navigate('/admin/login');
      return;
    }
    void loadAll();
  }, [user, authLoading, navigate, loadAll]);

  if (authLoading || !user || user.role !== 'ADMIN') {
    return null;
  }

  const handleDeleteProduct = async (product: AdminProduct) => {
    setErrorBanner(null);
    setBannerMessage(null);
    if (!window.confirm(`Delete "${product.name}" permanently from catalog?`)) return;
    try {
      await deleteAdminProduct(product.id);
      setBannerMessage(`Removed "${product.name}" from catalog.`);
      await loadAll();
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Could not delete product.';
      setErrorBanner(msg);
    }
  };

  const handleOrderStatusChange = async (
    orderId: string,
    status: (typeof ORDER_STATUSES)[number]
  ) => {
    setErrorBanner(null);
    try {
      await updateAdminOrderStatus(orderId, status);
      setBannerMessage(`Updated order status to ${status}.`);
      await loadAll();
    } catch {
      setErrorBanner('Could not update order status.');
    }
  };

  const handleCreatePromo = async (e: FormEvent) => {
    e.preventDefault();
    setErrorBanner(null);
    try {
      await createAdminPromo({
        code: promoCode,
        discountPercent: Number(promoDiscount),
        minOrder: Number(promoMinOrder),
        label: promoLabel,
      });
      setPromoCode('');
      setPromoLabel('');
      setBannerMessage('Promo code created.');
      await loadAll();
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Could not create promo code.';
      setErrorBanner(msg);
    }
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.slug.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#F7F3EA] text-[#17452F]">
      {/* Top Admin Header */}
      <header className="border-b border-[#B39458]/35 bg-[#17452F] text-[#F7F3EA]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-5">
            <Link to="/">
              <BrandLogo size="sm" />
            </Link>
            <span className="border border-[#B39458]/60 bg-[#103222] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B39458]">
              Admin Studio
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <span className="hidden text-[#F7F3EA]/75 sm:inline">{user.email}</span>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 border border-[#B39458]/40 px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F7F3EA] hover:border-[#B39458] hover:text-[#B39458]"
            >
              Storefront <ExternalLink className="h-3 w-3" />
            </Link>
            <button
              type="button"
              onClick={() => {
                logout();
                navigate('/admin/login');
              }}
              className="inline-flex items-center gap-1.5 bg-[#B39458] px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.2em] text-[#103222] hover:bg-[#CBB07A]"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="border-t border-[#B39458]/20 bg-[#103222]">
          <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-5 sm:px-8">
            {(
              [
                { key: 'overview', label: 'Overview', icon: LayoutDashboard },
                { key: 'products', label: `Products (${products.length})`, icon: ShoppingBag },
                { key: 'orders', label: `Orders (${orders.length})`, icon: Package },
                { key: 'promos', label: `Promo Codes (${promos.length})`, icon: Tag },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setTab(item.key)}
                  className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-4 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors ${
                    tab === item.key
                      ? 'border-[#B39458] text-[#B39458]'
                      : 'border-transparent text-[#F7F3EA]/70 hover:text-[#F7F3EA]'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8">
        {bannerMessage && (
          <div className="mb-6 flex items-center justify-between border border-[#B39458] bg-[#EDE6D6] px-4 py-3 text-xs font-medium text-[#17452F]">
            <span>✓ {bannerMessage}</span>
            <button type="button" onClick={() => setBannerMessage(null)}>
              ✕
            </button>
          </div>
        )}

        {errorBanner && (
          <div className="mb-6 flex items-center justify-between border border-red-300 bg-red-50 px-4 py-3 text-xs font-medium text-red-800">
            <span>{errorBanner}</span>
            <button type="button" onClick={() => setErrorBanner(null)}>
              ✕
            </button>
          </div>
        )}

        {/* OVERVIEW TAB */}
        {tab === 'overview' && stats && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="border border-[#B39458]/40 bg-[#F2ECE0] p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B39458]">
                  Gross Revenue
                </p>
                <p className="font-editorial mt-2 text-4xl font-semibold text-[#17452F]">
                  {formatINR(stats.metrics.totalRevenue)}
                </p>
              </div>
              <div className="border border-[#B39458]/40 bg-[#F2ECE0] p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B39458]">
                  Total Orders
                </p>
                <p className="font-editorial mt-2 text-4xl font-semibold text-[#17452F]">
                  {stats.metrics.totalOrders}
                </p>
              </div>
              <div className="border border-[#B39458]/40 bg-[#F2ECE0] p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B39458]">
                  Active Products
                </p>
                <p className="font-editorial mt-2 text-4xl font-semibold text-[#17452F]">
                  {stats.metrics.totalProducts}
                </p>
              </div>
              <div className="border border-[#B39458]/40 bg-[#F2ECE0] p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B39458]">
                  Customers & Subscribers
                </p>
                <p className="font-editorial mt-2 flex items-baseline gap-2 text-4xl font-semibold text-[#17452F]">
                  {stats.metrics.totalCustomers}
                  <span className="text-xs font-normal text-[#17452F]/65">
                    / {stats.metrics.totalSubscribers} list
                  </span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="border border-[#17452F]/15 bg-[#F2ECE0] p-6">
                <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#17452F]">
                  <AlertTriangle className="h-4 w-4 text-[#B39458]" />
                  <span>Low-Stock Alerts (≤ 3 units)</span>
                </div>
                {stats.lowStockVariants.length === 0 ? (
                  <p className="text-xs text-[#17452F]/70">All size variants well stocked.</p>
                ) : (
                  <div className="divide-y divide-[#17452F]/10 text-xs">
                    {stats.lowStockVariants.map((v) => (
                      <div
                        key={`${v.productId}-${v.size}`}
                        className="flex items-center justify-between py-2.5"
                      >
                        <div>
                          <p className="font-medium">{v.productName}</p>
                          <p className="text-[11px] text-[#17452F]/65">Size {v.size}</p>
                        </div>
                        <span className="bg-[#17452F] px-2.5 py-0.5 text-[10px] font-bold text-[#B39458]">
                          {v.stock} left
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="border border-[#17452F]/15 bg-[#F2ECE0] p-6">
                <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#17452F]">
                  <Users className="h-4 w-4 text-[#B39458]" />
                  <span>Recent Orders</span>
                </div>
                {stats.recentOrders.length === 0 ? (
                  <p className="text-xs text-[#17452F]/70">No orders placed yet.</p>
                ) : (
                  <div className="divide-y divide-[#17452F]/10 text-xs">
                    {stats.recentOrders.map((o) => (
                      <div
                        key={o.id}
                        className="flex items-center justify-between py-2.5"
                      >
                        <div>
                          <p className="font-mono font-bold">{o.orderNumber}</p>
                          <p className="text-[11px] text-[#17452F]/65">
                            {o.shippingAddress.fullName} • {o.status}
                          </p>
                        </div>
                        <span className="font-semibold">{formatINR(o.total)}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {tab === 'products' && (
          <div>
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="relative w-full sm:max-w-sm">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#B39458]" />
                <input
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search products by name, slug, or category..."
                  className="w-full border border-[#17452F]/25 bg-[#F2ECE0] py-2.5 pl-10 pr-4 text-xs focus:border-[#17452F] focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  setEditingProduct(null);
                  setModalOpen(true);
                }}
                className="inline-flex items-center justify-center gap-2 bg-[#17452F] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F7F3EA] transition-colors hover:bg-[#103222]"
              >
                <Plus className="h-4 w-4 text-[#B39458]" />
                <span>Add New Product</span>
              </button>
            </div>

            <div className="overflow-x-auto border border-[#17452F]/15 bg-[#F2ECE0]">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[#B39458]/35 bg-[#17452F] text-[10px] uppercase tracking-[0.2em] text-[#F7F3EA]">
                  <tr>
                    <th className="px-4 py-3.5">Garment</th>
                    <th className="px-4 py-3.5">Collection</th>
                    <th className="px-4 py-3.5">Price</th>
                    <th className="px-4 py-3.5">Size Stock</th>
                    <th className="px-4 py-3.5">Flags</th>
                    <th className="px-4 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#17452F]/12">
                  {filteredProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-[#EDE6D6]/70">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <img
                            src={p.colors[0]?.images[0]}
                            alt={p.name}
                            className="h-14 w-11 shrink-0 border border-[#17452F]/15 object-cover"
                          />
                          <div>
                            <p className="font-semibold text-[#17452F]">{p.name}</p>
                            <p className="font-mono text-[10px] text-[#17452F]/60">{p.slug}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="uppercase tracking-wider">{p.gender}</span>
                        <p className="text-[11px] text-[#17452F]/65">
                          {CATEGORY_LABELS[p.category] || p.category}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 font-semibold">
                        {formatINR(p.price)}
                        {p.compareAtPrice && (
                          <p className="text-[10px] font-normal text-[#17452F]/45 line-through">
                            {formatINR(p.compareAtPrice)}
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex flex-wrap gap-1">
                          {p.sizes.map((sz) => (
                            <span
                              key={sz}
                              className="border border-[#17452F]/20 bg-[#F7F3EA] px-1.5 py-0.5 text-[10px]"
                            >
                              {sz}:{p.stockBySize[sz] ?? 0}
                            </span>
                          ))}
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex flex-col gap-1 text-[10px]">
                          {p.badge && (
                            <span className="inline-block w-fit bg-[#17452F] px-2 py-0.5 font-semibold text-[#B39458]">
                              {p.badge}
                            </span>
                          )}
                          {p.isFeatured && <span>• Featured</span>}
                          {p.isNewArrival && <span>• New Drop</span>}
                        </div>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            to={`/product/${p.slug}`}
                            target="_blank"
                            title="View on storefront"
                            className="border border-[#17452F]/20 p-2 hover:border-[#17452F]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingProduct(p);
                              setModalOpen(true);
                            }}
                            title="Edit product"
                            className="border border-[#17452F]/20 p-2 hover:bg-[#17452F] hover:text-[#F7F3EA]"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleDeleteProduct(p)}
                            title="Delete product"
                            className="border border-red-200 p-2 text-red-700 hover:bg-red-700 hover:text-white"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {tab === 'orders' && (
          <div className="space-y-4">
            {orders.length === 0 ? (
              <div className="border border-[#B39458]/35 bg-[#F2ECE0] p-12 text-center text-sm text-[#17452F]/70">
                No customer orders have been placed yet.
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.id}
                  className="border border-[#B39458]/40 bg-[#F2ECE0] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#17452F]/12 pb-3">
                    <div>
                      <span className="font-mono text-sm font-bold text-[#17452F]">
                        {order.orderNumber}
                      </span>
                      <p className="mt-0.5 text-xs text-[#17452F]/70">
                        {order.shippingAddress.fullName} • {order.shippingAddress.city},{' '}
                        {order.shippingAddress.pincode} • {order.paymentMethod}
                      </p>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="text-sm font-semibold">{formatINR(order.total)}</span>
                      <select
                        value={order.status}
                        onChange={(e) =>
                          void handleOrderStatusChange(
                            order.id,
                            e.target.value as (typeof ORDER_STATUSES)[number]
                          )
                        }
                        className="border border-[#17452F] bg-[#17452F] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#B39458]"
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
                    {order.items.map((item) => (
                      <div key={item.productId + item.size} className="flex justify-between">
                        <span>
                          {item.name} ({item.size}, {item.colorName}) × {item.quantity}
                        </span>
                        <span className="font-medium">{formatINR(item.lineTotal)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* PROMO CODES TAB */}
        {tab === 'promos' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleCreatePromo}
              className="space-y-4 border border-[#17452F]/15 bg-[#F2ECE0] p-6 lg:col-span-5"
            >
              <h2 className="font-editorial text-2xl font-medium">Create Promo Code</h2>
              <input
                required
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                placeholder="Code (e.g. FESTIVE20)"
                className="w-full border border-[#17452F]/20 bg-[#F7F3EA] px-3.5 py-2.5 text-xs uppercase"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  type="number"
                  min={1}
                  max={80}
                  value={promoDiscount}
                  onChange={(e) => setPromoDiscount(Number(e.target.value))}
                  placeholder="Discount %"
                  className="border border-[#17452F]/20 bg-[#F7F3EA] px-3.5 py-2.5 text-xs"
                />
                <input
                  required
                  type="number"
                  min={0}
                  value={promoMinOrder}
                  onChange={(e) => setPromoMinOrder(Number(e.target.value))}
                  placeholder="Min Order (₹)"
                  className="border border-[#17452F]/20 bg-[#F7F3EA] px-3.5 py-2.5 text-xs"
                />
              </div>
              <input
                required
                value={promoLabel}
                onChange={(e) => setPromoLabel(e.target.value)}
                placeholder="Label (e.g. 20% Festive Atelier Offer)"
                className="w-full border border-[#17452F]/20 bg-[#F7F3EA] px-3.5 py-2.5 text-xs"
              />
              <button
                type="submit"
                className="w-full bg-[#17452F] py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F7F3EA]"
              >
                Create Code
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {promos.map((promo) => (
                <div
                  key={promo.id}
                  className="flex items-center justify-between border border-[#B39458]/35 bg-[#F2ECE0] p-4"
                >
                  <div>
                    <p className="font-mono text-sm font-bold text-[#17452F]">{promo.code}</p>
                    <p className="text-xs text-[#17452F]/75">
                      {promo.discountPercent}% off • Min ₹{promo.minOrder} • {promo.label}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={async () => {
                      await toggleAdminPromo(promo.id);
                      await loadAll();
                    }}
                    className={`px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] ${
                      promo.isActive
                        ? 'bg-[#17452F] text-[#B39458]'
                        : 'border border-[#17452F]/30 text-[#17452F]/60'
                    }`}
                  >
                    {promo.isActive ? 'Active' : 'Paused'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <ProductFormModal
        open={modalOpen}
        editingProduct={editingProduct}
        onClose={() => setModalOpen(false)}
        onSaved={() => {
          setBannerMessage(
            editingProduct
              ? `Updated "${editingProduct.name}".`
              : 'New product published to Trisheya catalog.'
          );
          void loadAll();
        }}
      />
    </div>
  );
}
