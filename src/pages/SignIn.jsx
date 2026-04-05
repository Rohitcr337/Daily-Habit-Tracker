import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';

export const SignIn = ({ onSubmit }) => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (error) setError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.email.trim() || !form.password.trim()) {
      setError('Please fill in both email and password.');
      return;
    }

    setIsSubmitting(true);
    const result = onSubmit(form);
    setIsSubmitting(false);

    if (!result.ok) {
      setError(result.message || 'Could not sign in. Please try again.');
      return;
    }

    navigate('/home', { replace: true });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900 p-4 md:p-8">
      <div className="mx-auto max-w-5xl min-h-[calc(100vh-2rem)] md:min-h-[calc(100vh-4rem)] grid lg:grid-cols-2 gap-6 items-center">
        <div className="hidden lg:block animate-fade-in">
          <h1 className="font-sora font-bold text-5xl leading-tight bg-gradient-to-r from-emerald-500 to-violet-600 bg-clip-text text-transparent">
            HabitFlow
          </h1>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-400 max-w-md">
            Sign in and keep your streaks alive with your daily habit dashboard.
          </p>
          <div className="mt-8 glass-effect rounded-2xl p-6 premium-shadow">
            <p className="text-sm text-slate-700 dark:text-slate-300">
              Build consistency with weekly views, analytics, and streak milestones in one place.
            </p>
          </div>
        </div>

        <div className="glass-effect rounded-3xl p-6 md:p-8 premium-shadow animate-slide-in">
          <div className="mb-6">
            <h2 className="font-sora font-bold text-3xl text-slate-900 dark:text-white">Sign In</h2>
            <p className="mt-2 text-slate-600 dark:text-slate-400">Welcome back to your tracker.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-2 text-sm font-semibold text-slate-900 dark:text-white">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={(event) => handleChange('email', event.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            <div>
              <label className="block mb-2 text-sm font-semibold text-slate-900 dark:text-white">Password</label>
              <input
                type="password"
                value={form.password}
                onChange={(event) => handleChange('password', event.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-3 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>

            {error && (
              <p className="rounded-xl bg-red-100 dark:bg-red-900/30 px-3 py-2 text-sm font-medium text-red-700 dark:text-red-300">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-3 text-white font-semibold transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 inline-flex items-center justify-center gap-2"
            >
              <LogIn size={18} />
              {isSubmitting ? 'Signing In...' : 'Sign In'}
            </button>
          </form>

          <p className="mt-5 text-sm text-slate-600 dark:text-slate-400">
            New here?{' '}
            <Link to="/signup" className="font-semibold text-emerald-600 dark:text-emerald-400 hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};