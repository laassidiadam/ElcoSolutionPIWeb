import { Activity, CheckCircle, XCircle, TrendingUp, Users, AlertTriangle } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Progress } from '../../components/ui/progress';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export function ResponsableDashboard() {
  const stats = [
    {
      title: 'Total Production Today',
      value: '12,458',
      change: '+8.2%',
      trend: 'up',
      icon: Activity,
      bgColor: 'bg-[rgba(0,169,157,0.10)]',
      textColor: 'text-[var(--brand-teal)]',
    },
    {
      title: 'OK Pieces',
      value: '11,892',
      change: '+5.4%',
      trend: 'up',
      icon: CheckCircle,
      bgColor: 'bg-green-500/10',
      textColor: 'text-green-500',
    },
    {
      title: 'NOT OK Pieces',
      value: '566',
      change: '-2.1%',
      trend: 'down',
      icon: XCircle,
      bgColor: 'bg-red-500/10',
      textColor: 'text-red-500',
    },
    {
      title: 'Defect Rate',
      value: '4.54%',
      change: '-0.3%',
      trend: 'down',
      icon: AlertTriangle,
      bgColor: 'bg-amber-500/10',
      textColor: 'text-amber-500',
    },
  ];

  const productionData = [
    { time: '00:00', production: 450 },
    { time: '04:00', production: 520 },
    { time: '08:00', production: 680 },
    { time: '12:00', production: 750 },
    { time: '16:00', production: 620 },
    { time: '20:00', production: 580 },
  ];

  const lineStatus = [
    { line: 'Line 1', efficiency: 94, status: 'running' },
    { line: 'Line 2', efficiency: 88, status: 'running' },
    { line: 'Line 3', efficiency: 0, status: 'idle' },
    { line: 'Line 4', efficiency: 96, status: 'running' },
    { line: 'Line 5', efficiency: 0, status: 'maintenance' },
    { line: 'Line 6', efficiency: 92, status: 'running' },
  ];

  const teamMembers = [
    { name: 'Alex Johnson', role: 'Engineer', status: 'active', tasks: 5 },
    { name: 'Maria Garcia', role: 'Technician', status: 'active', tasks: 3 },
    { name: 'David Kim', role: 'Engineer', status: 'break', tasks: 4 },
    { name: 'Lisa Wang', role: 'Technician', status: 'active', tasks: 6 },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Production Dashboard
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Real-time production monitoring and management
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
                <span className={`text-sm font-medium ${
                  stat.trend === 'up' ? 'text-green-500' : 'text-red-500'
                }`}>
                  {stat.change}
                </span>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">{stat.title}</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Production Chart */}
        <Card className="lg:col-span-2 p-6 dark:bg-slate-800 dark:border-slate-700">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
            Production Trend (24 Hours)
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={productionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="time" stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                <YAxis stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#1e293b', 
                    border: '1px solid #334155',
                    borderRadius: '8px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="production" 
                  stroke="var(--brand-teal)"
                  strokeWidth={2}
                  dot={{ fill: 'var(--brand-teal)', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Team Status */}
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
              Team Status
            </h2>
            <Users className="w-5 h-5 text-slate-400" />
          </div>
          <div className="space-y-4">
            {teamMembers.map((member, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[var(--brand-teal)] to-[var(--brand-blue)] rounded-full flex items-center justify-center shadow-sm">
                    <span className="text-white font-semibold text-sm">
                      {member.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{member.name}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{member.role}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`inline-block w-2 h-2 rounded-full ${
                    member.status === 'active' ? 'bg-green-500' : 
                    member.status === 'break' ? 'bg-amber-500' : 'bg-slate-400'
                  }`}></span>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{member.tasks} tasks</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Production Lines Status */}
      <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
          Production Lines Status
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {lineStatus.map((line, index) => (
            <div key={index} className="p-4 bg-slate-50 dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium text-slate-900 dark:text-white">{line.line}</span>
                <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                  line.status === 'running' ? 'bg-green-500/10 text-green-500' :
                  line.status === 'idle' ? 'bg-slate-500/10 text-slate-500' :
                  'bg-amber-500/10 text-amber-500'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    line.status === 'running' ? 'bg-green-500' :
                    line.status === 'idle' ? 'bg-slate-500' : 'bg-amber-500'
                  } animate-pulse`}></span>
                  {line.status}
                </span>
              </div>
              {line.status === 'running' && (
                <>
                  <Progress value={line.efficiency} className="h-2 mb-2" />
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Efficiency: <span className="font-medium text-slate-900 dark:text-white">{line.efficiency}%</span>
                  </p>
                </>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
