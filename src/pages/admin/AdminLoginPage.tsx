import { FormEvent, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, ShieldCheck } from 'lucide-react';
import { BrandLogo } from '../../components/common/BrandLogo';
import { useAuth } from '../../context/AuthContext';

export function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const { user, login, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.role === 'ADMIN') {
      navigate('/admin');
    }
  }, [user, navigate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const loggedIn = await login(email, password);
      if (loggedIn.role !== 'ADMIN') {
        logout();
        setError('This account does not have Admin Studio privileges.');
        return;
      }
      navigate('/admin');
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Invalid admin credentials.';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  const fillDemoAdmin = () => {
    setEmail('admin@trisheya.in');
    setPassword('Admin@Trisheya2026');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#103222] px-5 py-12 text-[#F7F3EA]">
      <div className="mb-8">
        <BrandLogo size="lg" />
      </div>

      <div className="w-full max-w-md border border-[#B39458]/50 bg-[#F7F3EA] p-8 text-[#17452F] shadow-2xl sm:p-10">
        <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
          <ShieldCheck className="h-4 w-4" />
          <span>Restricted Console</span>
        </div>
        <h1 className="font-editorial mt-2 text-4xl font-medium text-[#17452F]">
          Admin Studio Sign In
        </h1>
        <p className="mt-2 text-xs text-[#17452F]/70">
          Manage Trisheya’s catalog, small-batch inventory, customer orders, and promo privileges.
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em]">
              Admin Email
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@trisheya.in"
              className="w-full border border-[#17452F]/25 bg-[#F2ECE0] px-4 py-3 text-xs focus:border-[#17452F] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-[10px] font-semibold uppercase tracking-[0.2em]">
              Password
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full border border-[#17452F]/25 bg-[#F2ECE0] px-4 py-3 text-xs focus:border-[#17452F] focus:outline-none"
            />
          </div>

          {error && (
            <p className="border border-red-300 bg-red-50 p-3 text-xs text-red-800">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 bg-[#17452F] py-3.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#F7F3EA] transition-colors hover:bg-[#103222] disabled:opacity-60"
          >
            <Lock className="h-3.5 w-3.5 text-[#B39458]" />
            <span>{submitting ? 'Verifying...' : 'Enter Admin Studio'}</span>
          </button>
        </form>

        <div className="mt-6 flex items-center justify-between border-t border-[#17452F]/15 pt-4 text-[11px]">
          <button
            type="button"
            onClick={fillDemoAdmin}
            className="font-semibold text-[#B39458] hover:underline"
          >
            Use Seeded Admin Credentials
          </button>
          <Link to="/" className="text-[#17452F]/70 hover:text-[#17452F]">
            ← Back to Store
          </Link>
        </div>
      </div>
    </div>
  );
}
