import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';

// Auth Pages
import { WelcomePage } from './pages/auth/WelcomePage';
import { LoginPage } from './pages/auth/LoginPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/auth/ResetPasswordPage';

// Layout Components
import { Sidebar } from './components/shared/Sidebar';
import { Topbar } from './components/shared/Topbar';

// Super Admin Pages
import { AdminDashboard } from './pages/admin/AdminDashboard';

// Responsable Pages
import { ResponsableDashboard } from './pages/responsable/ResponsableDashboard';
import { ProductionLinesPage } from './pages/responsable/ProductionLinesPage';
import { AIPredictionPage } from './pages/responsable/AIPredictionPage';

// Shared Pages
import { UserManagementPage } from './pages/shared/UserManagementPage';
import { NotificationsPage } from './pages/shared/NotificationsPage';
import { ReclamationsPage } from './pages/shared/ReclamationsPage';
import { SettingsPage } from './pages/shared/SettingsPage';

type AuthView = 'welcome' | 'login' | 'forgot-password' | 'reset-password';

function AuthFlow() {
  const [authView, setAuthView] = useState<AuthView>('welcome');

  if (authView === 'welcome') {
    return (
      <div key={authView} className="elc-page">
        <WelcomePage onContinue={() => setAuthView('login')} />
      </div>
    );
  }

  if (authView === 'forgot-password') {
    return (
      <div key={authView} className="elc-page">
        <ForgotPasswordPage onBackToLogin={() => setAuthView('login')} />
      </div>
    );
  }

  if (authView === 'reset-password') {
    return (
      <div key={authView} className="elc-page">
        <ResetPasswordPage onSuccess={() => setAuthView('login')} />
      </div>
    );
  }

  return (
    <div key={authView} className="elc-page">
      <LoginPage onForgotPassword={() => setAuthView('forgot-password')} />
    </div>
  );
}

function Dashboard() {
  const { user } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    if (user?.role === 'super_admin') {
      switch (currentPage) {
        case 'dashboard':
          return <AdminDashboard />;
        case 'responsables':
          return <UserManagementPage />;
        case 'activity-logs':
          return <AdminDashboard />; // Placeholder
        case 'settings':
          return <SettingsPage />;
        default:
          return <AdminDashboard />;
      }
    } else {
      // Responsable
      switch (currentPage) {
        case 'dashboard':
          return <ResponsableDashboard />;
        case 'production-lines':
          return <ProductionLinesPage />;
        case 'ai-prediction':
          return <AIPredictionPage />;
        case 'team':
          return <UserManagementPage />;
        case 'notifications':
          return <NotificationsPage />;
        case 'reclamations':
          return <ReclamationsPage />;
        case 'settings':
          return <SettingsPage />;
        default:
          return <ResponsableDashboard />;
      }
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Topbar />
        <main className="flex-1 overflow-y-auto">
          <div key={currentPage} className="elc-page">
            {renderPage()}
          </div>
        </main>
      </div>
    </div>
  );
}

function AppContent() {
  const { isAuthenticated } = useAuth();

  return isAuthenticated ? <Dashboard /> : <AuthFlow />;
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ThemeProvider>
  );
}