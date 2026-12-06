import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function AuthPage() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const { login, register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (mode === 'login') {
        await login(email, password);
      } else {
        await register({ name, email, password, phone });
      }
      navigate('/account');
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { message?: string } } })?.response?.data?.message ||
        'Authentication failed. Please check your details.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[75vh] items-center justify-center bg-[#F7F3EA] px-5 py-16">
      <div className="w-full max-w-md border border-[#B39458]/45 bg-[#F2ECE0] p-8 sm:p-10">
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B39458]">
          Trisheya Atelier Membership
        </p>
        <h1 className="font-editorial mt-2 text-4xl font-medium text-[#17452F]">
          {mode === 'login' ? 'Welcome Back' : 'Create Your Account'}
        </h1>

        <div className="mt-6 grid grid-cols-2 border border-[#17452F]/20 bg-[#F7F3EA]">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError(null);
            }}
            className={`py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] ${
              mode === 'login' ? 'bg-[#17452F] text-[#F7F3EA]' : 'text-[#17452F]'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError(null);
            }}
            className={`py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] ${
              mode === 'register' ? 'bg-[#17452F] text-[#F7F3EA]' : 'text-[#17452F]'
            }`}
          >
            Join Atelier
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === 'register' && (
            <>
              <input
                required
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border border-[#17452F]/20 bg-[#F7F3EA] px-4 py-3 text-xs focus:border-[#17452F] focus:outline-none"
              />
              <input
                placeholder="Mobile Number (Optional)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-[#17452F]/20 bg-[#F7F3EA] px-4 py-3 text-xs focus:border-[#17452F] focus:outline-none"
              />
            </>
          )}
          <input
            required
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-[#17452F]/20 bg-[#F7F3EA] px-4 py-3 text-xs focus:border-[#17452F] focus:outline-none"
          />
          <input
            required
            type="password"
            minLength={6}
            placeholder="Password (min. 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-[#17452F]/20 bg-[#F7F3EA] px-4 py-3 text-xs focus:border-[#17452F] focus:outline-none"
          />

          {error && <p className="text-xs text-red-700">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#17452F] py-3.5 text-xs font-semibold uppercase tracking-[0.24em] text-[#F7F3EA] transition-colors hover:bg-[#103222] disabled:opacity-60"
          >
            {loading
              ? 'Please wait...'
              : mode === 'login'
              ? 'Sign In'
              : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}
