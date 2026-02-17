import { ArrowRight, Layers, Radar, Wrench, ShieldCheck } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { BrandLogo } from '../../components/shared/BrandLogo';

type WelcomePageProps = {
  onContinue: () => void;
};

export function WelcomePage({ onContinue }: WelcomePageProps) {
  return (
    <div className="min-h-screen bg-[var(--brand-page-bg)] dark:bg-slate-950">
      {/* Top navigation (ELC-like) */}
      <header className="sticky top-0 z-20 border-b border-slate-200/70 dark:border-slate-800 bg-white/90 dark:bg-slate-950/70 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BrandLogo className="h-9 w-auto" />
            <div className="leading-tight">
              <p className="font-semibold text-slate-900 dark:text-white">ELC Solutions</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Embedded systems • Industrial automation</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-700 dark:text-slate-300">
            <span className="font-medium text-[var(--brand-teal)]">Home</span>
            <span className="hover:text-[var(--brand-teal)] transition-colors">Solutions</span>
            <span className="hover:text-[var(--brand-teal)] transition-colors">Embedded Systems</span>
            <span className="hover:text-[var(--brand-teal)] transition-colors">Case Studies</span>
            <span className="hover:text-[var(--brand-teal)] transition-colors">Contact Us</span>
            <span className="hover:text-[var(--brand-teal)] transition-colors">News</span>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10">
        {/* Hero */}
        <div className="mb-8 elc-fade-up">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-2">
            Welcome to our company portfolio
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-3xl">
            Discover what we build, the industries we serve, and the Smart Factory Platform you’re about to use.
          </p>
        </div>

        {/* Content Card */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-lg elc-hover-lift elc-fade-up">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Company */}
            <div className="lg:col-span-1">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                About the company
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                We build industrial software that helps factories run safer, faster, and with higher
                quality. Our focus is connecting shop-floor signals to actionable dashboards for
                operators, engineers, and managers.
              </p>
            </div>

            {/* Projects */}
            <div className="lg:col-span-1">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-2">
                Our projects
              </h2>
              <ul className="space-y-3 text-sm">
                <li className="flex gap-3">
                  <Radar className="w-5 h-5 text-[var(--brand-teal)] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-slate-800 dark:text-slate-200 font-medium">Real-time monitoring</p>
                    <p className="text-slate-600 dark:text-slate-400">Live KPIs, line status, and alerts.</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <Wrench className="w-5 h-5 text-[var(--brand-teal)] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-slate-800 dark:text-slate-200 font-medium">Maintenance & uptime</p>
                    <p className="text-slate-600 dark:text-slate-400">Health tracking and preventive actions.</p>
                  </div>
                </li>
                <li className="flex gap-3">
                  <ShieldCheck className="w-5 h-5 text-[var(--brand-teal)] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-slate-800 dark:text-slate-200 font-medium">Quality & compliance</p>
                    <p className="text-slate-600 dark:text-slate-400">Traceability, audits, and reporting.</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* This project */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-2">
                <Layers className="w-5 h-5 text-[var(--brand-teal)]" />
                <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                  This project
                </h2>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  Smart Factory Platform — PCB Inspection & Production Management
                </span>
                <br />
                Centralize PCB quality control, production follow-up, and team operations in one
                modern interface.
              </p>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[rgba(0,169,157,0.06)] dark:bg-[rgba(0,169,157,0.12)] p-4">
                <p className="text-xs text-slate-600 dark:text-slate-400 mb-2 font-medium">Highlights</p>
                <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-1">
                  <li>- PCB OK / NOT OK tracking and defect insights</li>
                  <li>- Production lines overview and KPI dashboards</li>
                  <li>- Role-based access (Super Admin & Responsable)</li>
                  <li>- Notifications and reclamations workflow</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Ready to explore? Continue to sign in and access your dashboard.
            </p>
            <Button
              type="button"
              onClick={onContinue}
              className="h-11 px-6 rounded-full bg-[var(--brand-teal)] hover:bg-[var(--brand-teal-hover)] text-white shadow-sm transition-transform active:scale-[0.99]"
            >
              Continue to login
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}

