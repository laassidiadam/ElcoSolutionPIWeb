import { useState } from 'react';
import { Settings, User, Palette, Moon, Sun, Lock, Mail } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Switch } from '../../components/ui/switch';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';

export function SettingsPage() {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [name, setName] = useState(user?.name ?? '');
  const [email] = useState(user?.email ?? '');
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2 flex items-center gap-2">
          <Settings className="w-8 h-8 text-[var(--brand-teal)]" />
          Settings
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Manage your account and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Account */}
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <div className="flex items-center gap-2 mb-6">
            <User className="w-5 h-5 text-[var(--brand-teal)]" />
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Account
            </h2>
          </div>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <Label htmlFor="name" className="text-slate-700 dark:text-slate-300">
                Full name
              </Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-2 dark:bg-slate-900 dark:border-slate-700"
                placeholder="Your name"
              />
            </div>
            <div>
              <Label htmlFor="email" className="text-slate-700 dark:text-slate-300 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                Email address
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                readOnly
                disabled
                className="mt-2 dark:bg-slate-900/50 dark:border-slate-700 text-slate-500 dark:text-slate-400"
              />
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Contact support to change your email.
              </p>
            </div>
            <div className="pt-2">
              <Button
                type="submit"
                className="bg-[var(--brand-teal)] hover:bg-[var(--brand-teal-hover)]"
              >
                Save changes
              </Button>
              {showSuccess && (
                <span className="ml-3 text-sm text-green-600 dark:text-green-400">
                  Saved successfully
                </span>
              )}
            </div>
          </form>
        </Card>

        {/* Appearance - Light/Dark mode */}
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <div className="flex items-center gap-2 mb-6">
            <Palette className="w-5 h-5 text-[var(--brand-teal)]" />
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Appearance
            </h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-lg bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-700">
              <div className="flex items-center gap-3">
                {theme === 'dark' ? (
                  <Moon className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                ) : (
                  <Sun className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                )}
                <div>
                  <p className="font-medium text-slate-900 dark:text-white">
                    Theme
                  </p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {theme === 'dark' ? 'Dark mode' : 'Light mode'}
                  </p>
                </div>
              </div>
              <Switch
                checked={theme === 'dark'}
                onCheckedChange={(checked) => {
                  if (checked !== (theme === 'dark')) toggleTheme();
                }}
                aria-label="Toggle dark mode"
              />
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Switch between light and dark theme. Your choice is saved automatically.
            </p>
          </div>
        </Card>

        {/* Security - Change password link */}
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700 lg:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <Lock className="w-5 h-5 text-[var(--brand-teal)]" />
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Security
            </h2>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
            Keep your account secure by using a strong password.
          </p>
          <Button variant="outline" className="dark:border-slate-700">
            <Lock className="w-4 h-4 mr-2" />
            Change password
          </Button>
        </Card>
      </div>
    </div>
  );
}
