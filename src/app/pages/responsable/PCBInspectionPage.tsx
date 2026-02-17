import { CheckCircle, XCircle, AlertTriangle, Search, Filter, Download } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Progress } from '../../components/ui/progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export function PCBInspectionPage() {
  const inspectionStats = [
    { title: 'Total Inspected', value: '12,458', icon: CheckCircle, color: 'cyan' },
    { title: 'Passed (OK)', value: '11,892', icon: CheckCircle, color: 'green' },
    { title: 'Failed (NOT OK)', value: '566', icon: XCircle, color: 'red' },
    { title: 'Pass Rate', value: '95.46%', icon: AlertTriangle, color: 'emerald' },
  ];

  const defectTypes = [
    { name: 'Missing Components', count: 156, percentage: 27.6 },
    { name: 'Solder Issues', count: 134, percentage: 23.7 },
    { name: 'Wrong Placement', count: 98, percentage: 17.3 },
    { name: 'Damaged PCB', count: 87, percentage: 15.4 },
    { name: 'Other', count: 91, percentage: 16.0 },
  ];

  const pieData = [
    { name: 'OK', value: 11892, color: '#10B981' },
    { name: 'NOT OK', value: 566, color: '#EF4444' },
  ];

  const hourlyData = [
    { hour: '00:00', ok: 420, notOk: 18 },
    { hour: '04:00', ok: 480, notOk: 22 },
    { hour: '08:00', ok: 650, notOk: 28 },
    { hour: '12:00', ok: 720, notOk: 32 },
    { hour: '16:00', ok: 590, notOk: 26 },
    { hour: '20:00', ok: 550, notOk: 24 },
  ];

  const recentInspections = [
    { id: 'PCB-7843', time: '2 min ago', dimensions: '100x80mm', components: 245, status: 'ok', inspector: 'AI System' },
    { id: 'PCB-7842', time: '3 min ago', dimensions: '100x80mm', components: 245, status: 'ok', inspector: 'AI System' },
    { id: 'PCB-7841', time: '5 min ago', dimensions: '100x80mm', components: 243, status: 'not_ok', inspector: 'AI System', issue: 'Missing components' },
    { id: 'PCB-7840', time: '7 min ago', dimensions: '100x80mm', components: 245, status: 'ok', inspector: 'AI System' },
    { id: 'PCB-7839', time: '9 min ago', dimensions: '100x80mm', components: 244, status: 'not_ok', inspector: 'Manual', issue: 'Solder defect' },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            PCB Inspection Dashboard
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Real-time PCB quality monitoring and defect analysis
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="dark:border-slate-700">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button className="bg-[var(--brand-teal)] hover:bg-[var(--brand-teal-hover)]">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {inspectionStats.map((stat) => {
          const Icon = stat.icon;
          const colors = {
            cyan: 'bg-[rgba(0,169,157,0.10)] text-[var(--brand-teal)]',
            green: 'bg-green-500/10 text-green-500',
            red: 'bg-red-500/10 text-red-500',
            emerald: 'bg-emerald-500/10 text-emerald-500',
          };
          return (
            <Card key={stat.title} className="p-6 dark:bg-slate-800 dark:border-slate-700">
              <div className={`p-3 rounded-lg ${colors[stat.color as keyof typeof colors]} w-fit mb-4`}>
                <Icon className="w-6 h-6" />
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">{stat.title}</p>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Hourly Inspection Chart */}
        <Card className="lg:col-span-2 p-6 dark:bg-slate-800 dark:border-slate-700">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
            Hourly Inspection Results
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hourlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="hour" stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                <YAxis stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #334155',
                    borderRadius: '8px',
                  }}
                />
                <Bar dataKey="ok" fill="#10B981" name="OK" radius={[4, 4, 0, 0]} />
                <Bar dataKey="notOk" fill="#EF4444" name="NOT OK" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Pass/Fail Distribution */}
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
            Pass/Fail Distribution
          </h2>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 mt-4">
            {pieData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></span>
                  <span className="text-sm text-slate-600 dark:text-slate-400">{item.name}</span>
                </div>
                <span className="text-sm font-medium text-slate-900 dark:text-white">
                  {item.value.toLocaleString()}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Defect Types */}
      <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
          Defect Type Analysis
        </h2>
        <div className="space-y-4">
          {defectTypes.map((defect) => (
            <div key={defect.name}>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-slate-900 dark:text-white">{defect.name}</span>
                <span className="text-sm text-slate-600 dark:text-slate-400">
                  {defect.count} ({defect.percentage}%)
                </span>
              </div>
              <Progress value={defect.percentage} className="h-2" />
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Inspections */}
      <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
            Recent Inspections
          </h2>
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search by PCB ID..."
              className="pl-10 dark:bg-slate-900 dark:border-slate-700"
            />
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                  PCB ID
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                  Time
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                  Dimensions
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                  Components
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                  Inspector
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                  Issue
                </th>
              </tr>
            </thead>
            <tbody>
              {recentInspections.map((inspection, index) => (
                <tr key={index} className="border-b border-slate-200 dark:border-slate-700">
                  <td className="py-3 px-4 text-sm font-mono font-medium text-slate-900 dark:text-white">
                    {inspection.id}
                  </td>
                  <td className="py-3 px-4 text-sm text-slate-600 dark:text-slate-400">
                    {inspection.time}
                  </td>
                  <td className="py-3 px-4 text-sm text-slate-900 dark:text-white">
                    {inspection.dimensions}
                  </td>
                  <td className="py-3 px-4 text-sm text-slate-900 dark:text-white">
                    {inspection.components}
                  </td>
                  <td className="py-3 px-4">
                    <Badge variant={inspection.status === 'ok' ? 'default' : 'destructive'}>
                      {inspection.status === 'ok' ? 'OK' : 'NOT OK'}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-sm text-slate-600 dark:text-slate-400">
                    {inspection.inspector}
                  </td>
                  <td className="py-3 px-4 text-sm text-red-500">
                    {inspection.issue || '-'}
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
