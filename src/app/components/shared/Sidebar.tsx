import { 
  LayoutDashboard, 
  Users, 
  Activity, 
  TrendingUp, 
  Bell, 
  Settings,
  Shield,
  FileText
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { cn } from '../ui/utils';
import { BrandLogo } from './BrandLogo';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const { user } = useAuth();

  const superAdminLinks = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'responsables', label: 'Responsables', icon: Users },
    { id: 'activity-logs', label: 'Activity Logs', icon: Activity },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const responsableLinks = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'production-lines', label: 'Production Lines', icon: Activity },
    { id: 'ai-prediction', label: 'AI Prediction', icon: TrendingUp },
    { id: 'team', label: 'Team Management', icon: Users },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'reclamations', label: 'Reclamations', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const links = user?.role === 'super_admin' ? superAdminLinks : responsableLinks;

  return (
    <aside className="w-64 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-700 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3">
          <BrandLogo className="h-8 w-auto" />
          <div>
            <h1 className="font-bold text-slate-900 dark:text-white">Smart Factory</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {user?.role === 'super_admin' ? 'Admin Panel' : 'Production Hub'}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = currentPage === link.id;
          
          return (
            <button
              key={link.id}
              onClick={() => onNavigate(link.id)}
              className={cn(
                "relative w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all elc-hover-lift overflow-hidden",
                isActive
                  ? "bg-[var(--brand-teal)] text-white shadow-md shadow-[rgba(0,169,157,0.25)]"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
              )}
            >
              <span
                className={cn(
                  "absolute left-0 top-1/2 -translate-y-1/2 h-8 rounded-full transition-all duration-300",
                  isActive
                    ? "w-1.5 opacity-90 bg-white/90"
                    : "w-0 opacity-0 bg-transparent",
                )}
              />
              <Icon className="w-5 h-5 relative z-10" />
              <span className="font-medium relative z-10">{link.label}</span>
            </button>
          );
        })}
      </nav>

      {/* User Role Badge */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2 px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
          <Shield className="w-4 h-4 text-[var(--brand-teal)]" />
          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">
            {user?.role === 'super_admin' ? 'Super Admin' : 'Responsable'}
          </span>
        </div>
      </div>
    </aside>
  );
}
