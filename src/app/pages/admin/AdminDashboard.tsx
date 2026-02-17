import { Users, Activity, Bell, AlertTriangle, TrendingUp, Shield } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';

export function AdminDashboard() {
  const stats = [
    {
      title: 'Total Responsables',
      value: '12',
      change: '+2 this month',
      icon: Users,
      color: 'cyan',
      bgColor: 'bg-[rgba(0,169,157,0.10)]',
      textColor: 'text-[var(--brand-teal)]',
    },
    {
      title: 'Active Production Lines',
      value: '24',
      change: '92% uptime',
      icon: Activity,
      color: 'green',
      bgColor: 'bg-green-500/10',
      textColor: 'text-green-500',
    },
    {
      title: 'Pending Reclamations',
      value: '8',
      change: '3 high priority',
      icon: AlertTriangle,
      color: 'amber',
      bgColor: 'bg-amber-500/10',
      textColor: 'text-amber-500',
    },
    {
      title: 'System Health',
      value: '98%',
      change: 'All systems operational',
      icon: Shield,
      color: 'emerald',
      bgColor: 'bg-emerald-500/10',
      textColor: 'text-emerald-500',
    },
  ];

  const allActivity = [
    { user: 'John Doe', action: 'created new Responsable account', time: '5 min ago', type: 'success', category: 'management' },
    { user: 'Production Line 3', action: 'exceeded defect threshold', time: '12 min ago', type: 'warning', category: 'technical' },
    { user: 'Sarah Miller', action: 'submitted reclamation #1247', time: '1 hour ago', type: 'info', category: 'management' },
    { user: 'System', action: 'completed daily backup', time: '2 hours ago', type: 'success', category: 'technical' },
    { user: 'Mike Chen', action: 'updated security settings', time: '3 hours ago', type: 'info', category: 'management' },
    { user: 'Emma Wilson', action: 'assigned technician to production line', time: '4 hours ago', type: 'info', category: 'management' },
    { user: 'Machine SMT-01', action: 'requires maintenance', time: '5 hours ago', type: 'warning', category: 'technical' },
    { user: 'John Doe', action: 'updated team member permissions', time: '6 hours ago', type: 'success', category: 'management' },
  ];

  // Filter to only show management activities (remove technical matters)
  const recentActivity = allActivity.filter(activity => activity.category === 'management');

  const responsables = [
    { name: 'John Doe', email: 'john@factory.com', lines: 4, status: 'active' },
    { name: 'Sarah Miller', email: 'sarah@factory.com', lines: 6, status: 'active' },
    { name: 'Mike Chen', email: 'mike@factory.com', lines: 5, status: 'active' },
    { name: 'Emma Wilson', email: 'emma@factory.com', lines: 3, status: 'inactive' },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Super Admin Dashboard
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          System overview and management center
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="p-6 dark:bg-slate-800 dark:border-slate-700">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`w-6 h-6 ${stat.textColor}`} />
                </div>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">{stat.title}</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-white mb-1">{stat.value}</p>
              <p className="text-xs text-slate-500 dark:text-slate-500">{stat.change}</p>
            </Card>
          );
        })}
      </div>

      {/* Recent Activity */}
      <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
          Recent Activity
        </h2>
        <div className="space-y-4">
          {recentActivity.map((activity, index) => (
            <div key={index} className="flex items-start gap-4 pb-4 border-b border-slate-200 dark:border-slate-700 last:border-0">
              <div className={`w-2 h-2 rounded-full mt-2 ${
                activity.type === 'success' ? 'bg-green-500' :
                activity.type === 'warning' ? 'bg-amber-500' : 'bg-blue-500'
              }`}></div>
              <div className="flex-1">
                <p className="text-sm text-slate-900 dark:text-white">
                  <span className="font-medium">{activity.user}</span> {activity.action}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Responsables Overview */}
      <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            Responsables Overview
          </h2>
          <button className="text-sm text-[var(--brand-teal)] hover:text-[var(--brand-teal-hover)] font-medium">
            View All →
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                  Name
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                  Email
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                  Production Lines
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {responsables.map((resp, index) => (
                <tr key={index} className="border-b border-slate-200 dark:border-slate-700">
                  <td className="py-3 px-4 text-sm font-medium text-slate-900 dark:text-white">
                    {resp.name}
                  </td>
                  <td className="py-3 px-4 text-sm text-slate-600 dark:text-slate-400">
                    {resp.email}
                  </td>
                  <td className="py-3 px-4 text-sm text-slate-900 dark:text-white">
                    {resp.lines} lines
                  </td>
                  <td className="py-3 px-4">
                    <Badge variant={resp.status === 'active' ? 'default' : 'secondary'}>
                      {resp.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
