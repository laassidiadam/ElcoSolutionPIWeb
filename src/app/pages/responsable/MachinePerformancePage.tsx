import { Wrench, TrendingUp, Clock, AlertTriangle, Gauge } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Progress } from '../../components/ui/progress';
import { Badge } from '../../components/ui/badge';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface Machine {
  id: string;
  name: string;
  type: string;
  status: 'running' | 'idle' | 'maintenance' | 'error';
  efficiency: number;
  uptime: number;
  totalTime: number;
  cyclesCompleted: number;
  cyclesTarget: number;
  temperature: number;
  lastMaintenance: string;
  nextMaintenance: string;
}

export function MachinePerformancePage() {
  const machines: Machine[] = [
    {
      id: 'SMT-01',
      name: 'SMT Placement Machine 01',
      type: 'SMT',
      status: 'running',
      efficiency: 94.2,
      uptime: 22.5,
      totalTime: 24,
      cyclesCompleted: 3245,
      cyclesTarget: 3500,
      temperature: 24.5,
      lastMaintenance: '2024-01-15',
      nextMaintenance: '2024-02-15',
    },
    {
      id: 'SMT-02',
      name: 'SMT Placement Machine 02',
      type: 'SMT',
      status: 'running',
      efficiency: 88.5,
      uptime: 21.8,
      totalTime: 24,
      cyclesCompleted: 2987,
      cyclesTarget: 3500,
      temperature: 25.1,
      lastMaintenance: '2024-01-12',
      nextMaintenance: '2024-02-12',
    },
    {
      id: 'REFLOW-01',
      name: 'Reflow Oven 01',
      type: 'Reflow',
      status: 'running',
      efficiency: 96.8,
      uptime: 23.2,
      totalTime: 24,
      cyclesCompleted: 3890,
      cyclesTarget: 4000,
      temperature: 245.0,
      lastMaintenance: '2024-01-18',
      nextMaintenance: '2024-02-18',
    },
    {
      id: 'AOI-01',
      name: 'AOI Inspection System',
      type: 'AOI',
      status: 'maintenance',
      efficiency: 0,
      uptime: 0,
      totalTime: 24,
      cyclesCompleted: 0,
      cyclesTarget: 3000,
      temperature: 22.0,
      lastMaintenance: 'In progress',
      nextMaintenance: '2024-03-01',
    },
    {
      id: 'WAVE-01',
      name: 'Wave Soldering Machine',
      type: 'Wave Solder',
      status: 'running',
      efficiency: 91.3,
      uptime: 18.5,
      totalTime: 24,
      cyclesCompleted: 1845,
      cyclesTarget: 2000,
      temperature: 260.0,
      lastMaintenance: '2024-01-10',
      nextMaintenance: '2024-02-10',
    },
    {
      id: 'ICT-01',
      name: 'In-Circuit Tester',
      type: 'Testing',
      status: 'running',
      efficiency: 97.5,
      uptime: 23.5,
      totalTime: 24,
      cyclesCompleted: 2925,
      cyclesTarget: 3000,
      temperature: 23.5,
      lastMaintenance: '2024-01-20',
      nextMaintenance: '2024-02-20',
    },
  ];

  const performanceData = [
    { time: '00:00', efficiency: 92 },
    { time: '04:00', efficiency: 94 },
    { time: '08:00', efficiency: 96 },
    { time: '12:00', efficiency: 93 },
    { time: '16:00', efficiency: 91 },
    { time: '20:00', efficiency: 95 },
  ];

  const getStatusConfig = (status: string) => {
    const configs = {
      running: { color: 'text-green-500', bg: 'bg-green-500/10', border: 'border-green-500/20' },
      idle: { color: 'text-slate-500', bg: 'bg-slate-500/10', border: 'border-slate-500/20' },
      maintenance: { color: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
      error: { color: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/20' },
    };
    return configs[status as keyof typeof configs];
  };

  const totalUptime = machines.reduce((sum, m) => sum + m.uptime, 0);
  const avgEfficiency = machines.filter(m => m.status === 'running').reduce((sum, m) => sum + m.efficiency, 0) / machines.filter(m => m.status === 'running').length;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
          Machine Performance
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Monitor machine health, efficiency, and maintenance schedules
        </p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-[rgba(0,169,157,0.10)] rounded-lg">
              <Gauge className="w-5 h-5 text-[var(--brand-teal)]" />
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">Avg Efficiency</p>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{avgEfficiency.toFixed(1)}%</p>
        </Card>

        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-green-500/10 rounded-lg">
              <Clock className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">Total Uptime</p>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{totalUptime.toFixed(1)}h</p>
        </Card>

        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-blue-500/10 rounded-lg">
              <TrendingUp className="w-5 h-5 text-blue-500" />
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">Running Machines</p>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">
            {machines.filter(m => m.status === 'running').length} / {machines.length}
          </p>
        </Card>

        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-amber-500/10 rounded-lg">
              <Wrench className="w-5 h-5 text-amber-500" />
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400">Maintenance Due</p>
          </div>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">3</p>
        </Card>
      </div>

      {/* Performance Chart */}
      <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
          Overall Efficiency Trend (24 Hours)
        </h2>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
              <XAxis dataKey="time" stroke="#9CA3AF" style={{ fontSize: '12px' }} />
              <YAxis stroke="#9CA3AF" style={{ fontSize: '12px' }} domain={[80, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: '1px solid #334155',
                  borderRadius: '8px',
                }}
              />
              <Line
                type="monotone"
                dataKey="efficiency"
                stroke="var(--brand-teal)"
                strokeWidth={3}
                dot={{ fill: 'var(--brand-teal)', r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Machines Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {machines.map((machine) => {
          const statusConfig = getStatusConfig(machine.status);
          const uptimePercent = (machine.uptime / machine.totalTime) * 100;
          const cycleProgress = (machine.cyclesCompleted / machine.cyclesTarget) * 100;

          return (
            <Card key={machine.id} className={`p-6 dark:bg-slate-800 border-2 ${statusConfig.border} dark:border-slate-700`}>
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold text-slate-900 dark:text-white">{machine.name}</h3>
                    <Badge variant="outline" className="text-xs">{machine.type}</Badge>
                  </div>
                  <p className="text-sm font-mono text-slate-600 dark:text-slate-400">{machine.id}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${statusConfig.bg} ${statusConfig.color} border ${statusConfig.border}`}>
                  {machine.status}
                </span>
              </div>

              {/* Metrics */}
              {machine.status === 'running' && (
                <div className="space-y-4 mb-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className={`p-3 rounded-lg ${statusConfig.bg}`}>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">Efficiency</p>
                      <p className={`text-2xl font-bold ${statusConfig.color}`}>{machine.efficiency}%</p>
                    </div>
                    <div className="p-3 rounded-lg bg-slate-100 dark:bg-slate-900">
                      <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">Uptime</p>
                      <p className="text-2xl font-bold text-slate-900 dark:text-white">{uptimePercent.toFixed(0)}%</p>
                    </div>
                  </div>

                  {/* Cycle Progress */}
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-600 dark:text-slate-400">Cycles Completed</span>
                      <span className="font-medium text-slate-900 dark:text-white">
                        {machine.cyclesCompleted.toLocaleString()} / {machine.cyclesTarget.toLocaleString()}
                      </span>
                    </div>
                    <Progress value={cycleProgress} className="h-2" />
                  </div>
                </div>
              )}

              {/* Additional Info */}
              <div className="pt-4 border-t border-slate-200 dark:border-slate-700 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">Temperature</span>
                  <span className="font-medium text-slate-900 dark:text-white">{machine.temperature}°C</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">Last Maintenance</span>
                  <span className="font-medium text-slate-900 dark:text-white">{machine.lastMaintenance}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-600 dark:text-slate-400">Next Maintenance</span>
                  <span className="font-medium text-amber-500">{machine.nextMaintenance}</span>
                </div>
              </div>

              {/* Maintenance Warning */}
              {new Date(machine.nextMaintenance) < new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) && machine.status !== 'maintenance' && (
                <div className="mt-4 p-3 bg-amber-500/10 rounded-lg border border-amber-500/20 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  <p className="text-xs text-amber-500">Maintenance due soon</p>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
