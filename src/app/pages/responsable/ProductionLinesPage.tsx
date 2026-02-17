import { Activity, Pause, Wrench, AlertCircle, Settings, TrendingUp, Clock, Users } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Progress } from '../../components/ui/progress';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip } from 'recharts';

interface ProductionLine {
  id: string;
  name: string;
  status: 'running' | 'idle' | 'maintenance' | 'error';
  efficiency: number;
  currentProduction: number;
  targetProduction: number;
  uptime: number;
  operators: number;
  lastMaintenance: string;
  temperature: number;
  speed: number;
}

export function ProductionLinesPage() {
  const productionLines: ProductionLine[] = [
    {
      id: 'L1',
      name: 'SMT Assembly Line 1',
      status: 'running',
      efficiency: 94,
      currentProduction: 3245,
      targetProduction: 3500,
      uptime: 22.5,
      operators: 4,
      lastMaintenance: '2 days ago',
      temperature: 24.5,
      speed: 95,
    },
    {
      id: 'L2',
      name: 'SMT Assembly Line 2',
      status: 'running',
      efficiency: 88,
      currentProduction: 2987,
      targetProduction: 3500,
      uptime: 21.8,
      operators: 4,
      lastMaintenance: '5 days ago',
      temperature: 25.1,
      speed: 88,
    },
    {
      id: 'L3',
      name: 'THT Assembly Line',
      status: 'idle',
      efficiency: 0,
      currentProduction: 0,
      targetProduction: 2000,
      uptime: 0,
      operators: 0,
      lastMaintenance: '1 day ago',
      temperature: 22.0,
      speed: 0,
    },
    {
      id: 'L4',
      name: 'AOI Inspection Line',
      status: 'running',
      efficiency: 96,
      currentProduction: 3890,
      targetProduction: 4000,
      uptime: 23.2,
      operators: 3,
      lastMaintenance: '3 days ago',
      temperature: 23.8,
      speed: 98,
    },
    {
      id: 'L5',
      name: 'Testing & Verification',
      status: 'maintenance',
      efficiency: 0,
      currentProduction: 0,
      targetProduction: 2500,
      uptime: 0,
      operators: 2,
      lastMaintenance: 'In progress',
      temperature: 22.5,
      speed: 0,
    },
    {
      id: 'L6',
      name: 'Packaging Line',
      status: 'running',
      efficiency: 92,
      currentProduction: 2770,
      targetProduction: 3000,
      uptime: 22.9,
      operators: 3,
      lastMaintenance: '4 days ago',
      temperature: 24.2,
      speed: 92,
    },
  ];

  const getStatusConfig = (status: string) => {
    const configs = {
      running: { 
        icon: Activity, 
        label: 'Running', 
        color: 'text-green-500', 
        bg: 'bg-green-500/10',
        border: 'border-green-500/20'
      },
      idle: { 
        icon: Pause, 
        label: 'Idle', 
        color: 'text-slate-500', 
        bg: 'bg-slate-500/10',
        border: 'border-slate-500/20'
      },
      maintenance: { 
        icon: Wrench, 
        label: 'Maintenance', 
        color: 'text-amber-500', 
        bg: 'bg-amber-500/10',
        border: 'border-amber-500/20'
      },
      error: { 
        icon: AlertCircle, 
        label: 'Error', 
        color: 'text-red-500', 
        bg: 'bg-red-500/10',
        border: 'border-red-500/20'
      },
    };
    return configs[status as keyof typeof configs];
  };

  const buildTrend = (base: number) => {
    const safeBase = Math.max(0, base);
    return [
      { label: 'T-3h', value: Math.max(0, safeBase - 6) },
      { label: 'T-2h', value: Math.max(0, safeBase - 3) },
      { label: 'T-1h', value: safeBase },
      { label: 'Now', value: Math.min(100, safeBase + 2) },
    ];
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Production Lines Monitoring
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Real-time monitoring of all production lines
          </p>
        </div>
        <Button className="bg-[var(--brand-teal)] hover:bg-[var(--brand-teal-hover)]">
          <Settings className="w-4 h-4 mr-2" />
          Configure Lines
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 dark:bg-slate-800 dark:border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-lg bg-[rgba(0,169,157,0.08)] text-[var(--brand-teal)]">
                <Activity className="w-4 h-4" />
              </span>
              <p className="text-sm text-slate-600 dark:text-slate-400">Running Lines</p>
            </div>
            <Badge variant="outline" className="text-xs border-emerald-400/40 text-emerald-500 bg-emerald-500/5">
              Stable
            </Badge>
          </div>
          <p className="text-2xl font-bold text-emerald-500 mb-1">4 / 6</p>
          <Progress value={66} className="h-1.5" />
        </Card>
        <Card className="p-4 dark:bg-slate-800 dark:border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-lg bg-[rgba(0,134,201,0.08)] text-[var(--brand-blue)]">
                <TrendingUp className="w-4 h-4" />
              </span>
              <p className="text-sm text-slate-600 dark:text-slate-400">Average Efficiency</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-[var(--brand-teal)] mb-1">92.5%</p>
          <Progress value={92.5} className="h-1.5" />
        </Card>
        <Card className="p-4 dark:bg-slate-800 dark:border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-lg bg-sky-500/10 text-sky-500">
                <Clock className="w-4 h-4" />
              </span>
              <p className="text-sm text-slate-600 dark:text-slate-400">Total Uptime</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-sky-500 mb-1">90.2h</p>
          <Progress value={90.2} className="h-1.5" />
        </Card>
        <Card className="p-4 dark:bg-slate-800 dark:border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <span className="p-2 rounded-lg bg-indigo-500/10 text-indigo-500">
                <Users className="w-4 h-4" />
              </span>
              <p className="text-sm text-slate-600 dark:text-slate-400">Active Operators</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-indigo-500 mb-1">14</p>
          <Progress value={80} className="h-1.5" />
        </Card>
      </div>

      {/* Production Lines Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {productionLines.map((line) => {
          const statusConfig = getStatusConfig(line.status);
          const Icon = statusConfig.icon;
          const completionPercent = (line.currentProduction / line.targetProduction) * 100;
          const trend = buildTrend(line.efficiency);

          return (
            <Card key={line.id} className={`p-6 dark:bg-slate-800 border-2 ${statusConfig.border} dark:border-slate-700`}>
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="text-2xl font-mono font-bold text-[var(--brand-teal)]">{line.id}</div>
                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">{line.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Icon className={`w-4 h-4 ${statusConfig.color}`} />
                      <span className={`text-sm font-medium ${statusConfig.color}`}>
                        {statusConfig.label}
                      </span>
                    </div>
                  </div>
                </div>
                <Button variant="ghost" size="icon">
                  <Settings className="w-4 h-4" />
                </Button>
              </div>

              {/* Metrics */}
              {line.status === 'running' && (
                <>
                  <div className="mb-4">
                    <p className="text-xs text-slate-600 dark:text-slate-400 mb-1 flex items-center gap-2">
                      <span className={`inline-flex h-5 w-5 items-center justify-center rounded-full ${statusConfig.bg}`}>
                        <Activity className={`w-3 h-3 ${statusConfig.color}`} />
                      </span>
                      Live efficiency trend
                    </p>
                    <div className="h-20">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={trend}>
                          <XAxis dataKey="label" hide />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: '#020617',
                              borderRadius: 8,
                              border: '1px solid rgba(148, 163, 184, 0.35)',
                              fontSize: 11,
                            }}
                            formatter={(value: number) => [`${value.toFixed(1)}%`, 'Efficiency']}
                          />
                          <Area
                            type="monotone"
                            dataKey="value"
                            stroke="var(--brand-teal)"
                            fill="var(--brand-teal)"
                            fillOpacity={0.18}
                            strokeWidth={2}
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Production Progress */}
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-slate-600 dark:text-slate-400">Production Progress</span>
                      <span className="font-medium text-slate-900 dark:text-white">
                        {line.currentProduction.toLocaleString()} / {line.targetProduction.toLocaleString()}
                      </span>
                    </div>
                    <Progress value={completionPercent} className="h-2" />
                  </div>
                </>
              )}

              {/* Additional Info */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                <div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">Uptime</p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">{line.uptime}h</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">Operators</p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">{line.operators}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mb-1">Temp</p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">{line.temperature}°C</p>
                </div>
              </div>

              <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-700">
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Last Maintenance: <span className="text-slate-900 dark:text-white">{line.lastMaintenance}</span>
                </p>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
