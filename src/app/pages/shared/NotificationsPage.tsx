import { useState } from 'react';
import { Bell, AlertTriangle, CheckCircle, Info, XCircle, Filter } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'success' | 'warning' | 'error' | 'info';
  time: string;
  read: boolean;
}

export function NotificationsPage() {
  const [activeFilter, setActiveFilter] = useState<'all' | 'unread' | 'success' | 'warning' | 'error' | 'info'>('all');

  const notifications: Notification[] = [
    {
      id: '1',
      title: 'Defect Rate Alert',
      message: 'Production Line 3 has exceeded the defect threshold of 5%. Current rate: 6.2%',
      type: 'error',
      time: '5 minutes ago',
      read: false,
    },
    {
      id: '2',
      title: 'Maintenance Scheduled',
      message: 'Machine SMT-02 maintenance has been scheduled for tomorrow at 08:00',
      type: 'info',
      time: '15 minutes ago',
      read: false,
    },
    {
      id: '3',
      title: 'Production Target Achieved',
      message: 'Line 1 has achieved 105% of today\'s production target. Great work!',
      type: 'success',
      time: '1 hour ago',
      read: true,
    },
    {
      id: '4',
      title: 'Low Material Stock',
      message: 'PCB substrate stock is running low. Current inventory: 250 units',
      type: 'warning',
      time: '2 hours ago',
      read: true,
    },
    {
      id: '5',
      title: 'Quality Inspection Completed',
      message: 'Batch #2847 inspection completed. Pass rate: 98.5%',
      type: 'success',
      time: '3 hours ago',
      read: true,
    },
    {
      id: '6',
      title: 'System Update Available',
      message: 'New factory management system update v2.5.0 is available',
      type: 'info',
      time: '5 hours ago',
      read: true,
    },
  ];

  const getIcon = (type: string) => {
    switch (type) {
      case 'success': return CheckCircle;
      case 'warning': return AlertTriangle;
      case 'error': return XCircle;
      case 'info': return Info;
      default: return Bell;
    }
  };

  const getColors = (type: string) => {
    switch (type) {
      case 'success': return { icon: 'text-green-500', bg: 'bg-green-500/10', border: 'border-green-500/20' };
      case 'warning': return { icon: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/20' };
      case 'error': return { icon: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/20' };
      case 'info': return { icon: 'text-[var(--brand-teal)]', bg: 'bg-[rgba(0,169,157,0.10)]', border: 'border-[rgba(0,169,157,0.25)]' };
      default: return { icon: 'text-slate-500', bg: 'bg-slate-500/10', border: 'border-slate-500/20' };
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const filteredNotifications = notifications.filter((notification) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'unread') return !notification.read;
    return notification.type === activeFilter;
  });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Notifications
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Stay updated with system alerts and important messages
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="dark:border-slate-700">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" className="dark:border-slate-700">
            Mark all as read
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 dark:bg-slate-800 dark:border-slate-700">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Total</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{notifications.length}</p>
        </Card>
        <Card className="p-4 dark:bg-slate-800 dark:border-slate-700">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Unread</p>
          <p className="text-2xl font-bold text-[var(--brand-teal)]">{unreadCount}</p>
        </Card>
        <Card className="p-4 dark:bg-slate-800 dark:border-slate-700">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Alerts</p>
          <p className="text-2xl font-bold text-red-500">
            {notifications.filter(n => n.type === 'error').length}
          </p>
        </Card>
        <Card className="p-4 dark:bg-slate-800 dark:border-slate-700">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Warnings</p>
          <p className="text-2xl font-bold text-amber-500">
            {notifications.filter(n => n.type === 'warning').length}
          </p>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4 dark:bg-slate-800 dark:border-slate-700">
        <div className="flex flex-wrap gap-3">
          <Button
            variant={activeFilter === 'all' ? 'default' : 'outline'}
            size="sm"
            className="flex items-center gap-2"
            onClick={() => setActiveFilter('all')}
          >
            <Bell className="w-4 h-4" />
            <span>All</span>
            <Badge variant="secondary" className="ml-1">
              {notifications.length}
            </Badge>
          </Button>
          <Button
            variant={activeFilter === 'unread' ? 'default' : 'outline'}
            size="sm"
            className="flex items-center gap-2"
            onClick={() => setActiveFilter('unread')}
          >
            <Bell className="w-4 h-4" />
            <span>Unread</span>
            <Badge variant="secondary" className="ml-1">
              {unreadCount}
            </Badge>
          </Button>
          <Button
            variant={activeFilter === 'error' ? 'default' : 'outline'}
            size="sm"
            className="flex items-center gap-2"
            onClick={() => setActiveFilter('error')}
          >
            <XCircle className="w-4 h-4 text-red-500" />
            <span>Alerts</span>
            <Badge variant="secondary" className="ml-1">
              {notifications.filter((n) => n.type === 'error').length}
            </Badge>
          </Button>
          <Button
            variant={activeFilter === 'warning' ? 'default' : 'outline'}
            size="sm"
            className="flex items-center gap-2"
            onClick={() => setActiveFilter('warning')}
          >
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <span>Warnings</span>
            <Badge variant="secondary" className="ml-1">
              {notifications.filter((n) => n.type === 'warning').length}
            </Badge>
          </Button>
          <Button
            variant={activeFilter === 'success' ? 'default' : 'outline'}
            size="sm"
            className="flex items-center gap-2"
            onClick={() => setActiveFilter('success')}
          >
            <CheckCircle className="w-4 h-4 text-green-500" />
            <span>Success</span>
            <Badge variant="secondary" className="ml-1">
              {notifications.filter((n) => n.type === 'success').length}
            </Badge>
          </Button>
          <Button
            variant={activeFilter === 'info' ? 'default' : 'outline'}
            size="sm"
            className="flex items-center gap-2"
            onClick={() => setActiveFilter('info')}
          >
            <Info className="w-4 h-4 text-[var(--brand-teal)]" />
            <span>Info</span>
            <Badge variant="secondary" className="ml-1">
              {notifications.filter((n) => n.type === 'info').length}
            </Badge>
          </Button>
        </div>
      </Card>

      {/* Notifications List */}
      <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
        <div className="space-y-4">
          {filteredNotifications.map((notification) => {
            const Icon = getIcon(notification.type);
            const colors = getColors(notification.type);

            return (
              <div
                key={notification.id}
                className={`p-4 rounded-lg border-2 ${
                  notification.read ? 'bg-transparent' : 'bg-slate-50 dark:bg-slate-900'
                } ${colors.border} dark:border-slate-700 transition-all hover:shadow-md`}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg ${colors.bg} flex-shrink-0`}>
                    <Icon className={`w-6 h-6 ${colors.icon}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-slate-900 dark:text-white">
                          {notification.title}
                        </h3>
                        {!notification.read && (
                          <span className="inline-block w-2 h-2 bg-[var(--brand-teal)] rounded-full"></span>
                        )}
                      </div>
                      <span className="text-sm text-slate-500 dark:text-slate-500 whitespace-nowrap">
                        {notification.time}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                      {notification.message}
                    </p>
                    <div className="flex items-center gap-2">
                      {!notification.read && (
                        <Button variant="ghost" size="sm" className="h-8 text-[var(--brand-teal)] hover:text-[var(--brand-teal-hover)]">
                          Mark as read
                        </Button>
                      )}
                      <Button variant="ghost" size="sm" className="h-8">
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
