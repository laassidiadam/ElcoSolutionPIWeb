import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Cpu, Lock, Mail, AlertCircle } from 'lucide-react';
import { BrandLogo } from '../../components/shared/BrandLogo';

export function LoginPage({ onForgotPassword }: { onForgotPassword: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
    } catch (err) {
      setError('Invalid credentials. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--brand-page-bg)] dark:bg-slate-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md relative z-10">
        {/* Logo and Header */}
        <div className="text-center mb-8 elc-fade-up">
          <div className="flex justify-center mb-4">
            <BrandLogo className="h-12 w-auto elc-float" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Smart Factory Platform</h1>
          <p className="text-slate-600 dark:text-slate-400">PCB Inspection & Production Management</p>
        </div>

        {/* Login Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-lg elc-hover-lift elc-fade-up">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-1">Welcome Back</h2>
            <p className="text-slate-600 dark:text-slate-400 text-sm">Sign in to access your dashboard</p>
          </div>

          {error && (
            <div className="mb-4 p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-red-500 dark:text-red-400" />
              <p className="text-red-600 dark:text-red-400 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="email" className="text-slate-700 dark:text-slate-300">Email Address</Label>
              <div className="relative mt-2">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500" />
                <Input
                  id="email"
                  type="email"
                  placeholder="admin@factory.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-11 bg-white dark:bg-slate-950/30 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="password" className="text-slate-700 dark:text-slate-300">Password</Label>
              <div className="relative mt-2">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-11 bg-white dark:bg-slate-950/30 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-slate-600 dark:text-slate-400 cursor-pointer">
                <input type="checkbox" className="rounded border-slate-300 dark:border-slate-700" />
                Remember me
              </label>
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-[var(--brand-teal)] hover:text-[var(--brand-teal-hover)] transition-colors"
              >
                Forgot password?
              </button>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-full bg-[var(--brand-teal)] hover:bg-[var(--brand-teal-hover)] text-white shadow-sm transition-transform active:scale-[0.99]"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-[rgba(0,169,157,0.06)] dark:bg-[rgba(0,169,157,0.12)]">
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-2 font-medium">Demo Credentials:</p>
            <div className="space-y-1 text-xs text-slate-500 dark:text-slate-500">
              <p><span className="text-[var(--brand-teal)]">Super Admin:</span> admin@factory.com</p>
              <p><span className="text-[var(--brand-teal)]">Responsable:</span> manager@factory.com</p>
              <p className="text-slate-600 dark:text-slate-600">Password: any</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 text-center">
          <div className="flex items-center justify-center gap-2 text-slate-500 dark:text-slate-500 text-sm">
            <Cpu className="w-4 h-4" />
            <span>Powered by Advanced PCB Inspection Technology</span>
          </div>
        </div>
      </div>
    </div>
  );
}
