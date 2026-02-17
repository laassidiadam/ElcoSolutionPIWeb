import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Mail, ArrowLeft, CheckCircle } from 'lucide-react';
import { BrandLogo } from '../../components/shared/BrandLogo';

export function ForgotPasswordPage({ onBackToLogin }: { onBackToLogin: () => void }) {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setSent(true);
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[var(--brand-page-bg)] dark:bg-slate-950 flex items-center justify-center p-4">

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8 elc-fade-up">
          <div className="flex justify-center mb-4">
            <BrandLogo className="h-12 w-auto elc-float" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Smart Factory Platform</h1>
        </div>

        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-lg elc-hover-lift elc-fade-up">
          {!sent ? (
            <>
              <div className="mb-6">
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-1">Forgot Password?</h2>
                <p className="text-slate-600 dark:text-slate-400 text-sm">Enter your email to receive a reset link</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="email" className="text-slate-700 dark:text-slate-300">Email Address</Label>
                  <div className="relative mt-2">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-slate-500" />
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@factory.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-11 bg-white dark:bg-slate-950/30 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500"
                      required
                    />
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full h-11 rounded-full bg-[var(--brand-teal)] hover:bg-[var(--brand-teal-hover)] text-white shadow-sm transition-transform active:scale-[0.99]"
                >
                  {loading ? 'Sending...' : 'Send Reset Link'}
                </Button>
              </form>
            </>
          ) : (
            <div className="text-center py-4">
              <div className="flex justify-center mb-4">
                <CheckCircle className="w-16 h-16 text-green-500 dark:text-green-400" />
              </div>
              <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-2">Check Your Email</h2>
              <p className="text-slate-600 dark:text-slate-400 mb-6">
                We've sent a password reset link to <span className="text-[var(--brand-teal)]">{email}</span>
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-500 mb-4">
                Didn't receive the email? Check your spam folder or try again.
              </p>
            </div>
          )}

          <button
            onClick={onBackToLogin}
            className="w-full mt-6 flex items-center justify-center gap-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Login
          </button>
        </div>
      </div>
    </div>
  );
}
