import { TrendingUp, Brain, AlertCircle, Zap } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export function AIPredictionPage() {
  const defectPrediction = [
    { time: '00:00', actual: 2.3, predicted: 2.5, threshold: 5 },
    { time: '04:00', actual: 2.6, predicted: 2.8, threshold: 5 },
    { time: '08:00', actual: 3.4, predicted: 3.2, threshold: 5 },
    { time: '12:00', actual: 4.3, predicted: 4.1, threshold: 5 },
    { time: '16:00', actual: 4.9, predicted: 5.2, threshold: 5 },
    { time: '20:00', actual: 5.1, predicted: 4.8, threshold: 5 },
    { time: '24:00', actual: null, predicted: 3.9, threshold: 5 },
    { time: '28:00', actual: null, predicted: 3.5, threshold: 5 },
  ];

  const productionForecast = [
    { hour: '08:00', forecast: 520, actual: 510 },
    { hour: '09:00', forecast: 540, actual: 535 },
    { hour: '10:00', forecast: 560, actual: 555 },
    { hour: '11:00', forecast: 580, actual: 575 },
    { hour: '12:00', forecast: 600, actual: 590 },
    { hour: '13:00', forecast: 610, actual: null },
    { hour: '14:00', forecast: 620, actual: null },
    { hour: '15:00', forecast: 600, actual: null },
  ];

  const insights = [
    {
      title: 'Defect Rate Increase Predicted',
      description: 'AI model predicts a 12% increase in defect rate during peak hours (12-16:00). Consider adjusting machine parameters.',
      severity: 'warning',
      confidence: 87,
      icon: AlertCircle,
    },
    {
      title: 'Production Optimization Opportunity',
      description: 'Line 2 can achieve 8% higher efficiency by adjusting speed to 92%. Estimated additional output: 280 units/day.',
      severity: 'info',
      confidence: 92,
      icon: TrendingUp,
    },
    {
      title: 'Maintenance Required Soon',
      description: 'Machine SMT-02 showing early wear indicators. Recommend scheduling maintenance within 48 hours to prevent downtime.',
      severity: 'warning',
      confidence: 94,
      icon: Zap,
    },
  ];

  const modelMetrics = [
    { name: 'Defect Prediction', accuracy: 94.2, precision: 92.8, recall: 91.5 },
    { name: 'Production Forecast', accuracy: 96.5, precision: 95.3, recall: 94.8 },
    { name: 'Maintenance Prediction', accuracy: 89.7, precision: 88.2, recall: 90.1 },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            AI Prediction & Analytics
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Machine learning insights for production optimization
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-[rgba(0,169,157,0.10)] rounded-lg border border-[rgba(0,169,157,0.25)]">
          <Brain className="w-5 h-5 text-[var(--brand-teal)]" />
          <span className="text-sm font-medium text-[var(--brand-teal)]">AI Models Active</span>
        </div>
      </div>

      {/* AI Insights Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {insights.map((insight, index) => {
          const Icon = insight.icon;
          const severityColors = {
            warning: 'border-amber-500/30 bg-amber-500/5',
            info: 'border-[rgba(0,169,157,0.25)] bg-[rgba(0,169,157,0.05)]',
          };
          const iconColors = {
            warning: 'text-amber-500 bg-amber-500/10',
            info: 'text-[var(--brand-teal)] bg-[rgba(0,169,157,0.10)]',
          };

          return (
            <Card 
              key={index} 
              className={`p-6 border-2 dark:bg-slate-800 ${severityColors[insight.severity as keyof typeof severityColors]}`}
            >
              <div className={`p-3 rounded-lg w-fit mb-4 ${iconColors[insight.severity as keyof typeof iconColors]}`}>
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{insight.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">{insight.description}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500 dark:text-slate-500">Confidence</span>
                <span className="font-semibold text-slate-900 dark:text-white">{insight.confidence}%</span>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Defect Prediction */}
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
            AI Defect Rate Prediction
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={defectPrediction}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="time" stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                <YAxis stroke="#9CA3AF" style={{ fontSize: '12px' }} label={{ value: 'Defect Rate (%)', angle: -90, position: 'insideLeft', style: { fill: '#9CA3AF' } }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #334155',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="threshold" 
                  stroke="#EF4444" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="Threshold"
                  dot={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="actual" 
                  stroke="#10B981" 
                  strokeWidth={2}
                  name="Actual"
                  dot={{ fill: '#10B981', r: 4 }}
                  connectNulls={false}
                />
                <Line 
                  type="monotone" 
                  dataKey="predicted" 
                  stroke="var(--brand-teal)"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  name="AI Predicted"
                  dot={{ fill: 'var(--brand-teal)', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Production Forecast */}
        <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
          <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
            Production Forecast
          </h2>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={productionForecast}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis dataKey="hour" stroke="#9CA3AF" style={{ fontSize: '12px' }} />
                <YAxis stroke="#9CA3AF" style={{ fontSize: '12px' }} label={{ value: 'Units', angle: -90, position: 'insideLeft', style: { fill: '#9CA3AF' } }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #334155',
                    borderRadius: '8px',
                  }}
                />
                <Legend />
                <Area 
                  type="monotone" 
                  dataKey="forecast" 
                  stroke="var(--brand-teal)" 
                  fill="var(--brand-teal)"
                  fillOpacity={0.2}
                  strokeWidth={2}
                  name="AI Forecast"
                />
                <Area 
                  type="monotone" 
                  dataKey="actual" 
                  stroke="#10B981" 
                  fill="#10B981"
                  fillOpacity={0.3}
                  strokeWidth={2}
                  name="Actual"
                  connectNulls={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Model Performance */}
      <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white mb-4">
          AI Model Performance Metrics
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                  Model
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                  Accuracy
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                  Precision
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                  Recall
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {modelMetrics.map((model, index) => (
                <tr key={index} className="border-b border-slate-200 dark:border-slate-700">
                  <td className="py-4 px-4 text-sm font-medium text-slate-900 dark:text-white">
                    {model.name}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-slate-200 dark:bg-slate-700 rounded-full h-2 max-w-[100px]">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: `${model.accuracy}%` }}></div>
                      </div>
                      <span className="text-sm font-medium text-slate-900 dark:text-white">{model.accuracy}%</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-slate-200 dark:bg-slate-700 rounded-full h-2 max-w-[100px]">
                        <div className="bg-[var(--brand-teal)] h-2 rounded-full" style={{ width: `${model.precision}%` }}></div>
                      </div>
                      <span className="text-sm font-medium text-slate-900 dark:text-white">{model.precision}%</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-slate-200 dark:bg-slate-700 rounded-full h-2 max-w-[100px]">
                        <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${model.recall}%` }}></div>
                      </div>
                      <span className="text-sm font-medium text-slate-900 dark:text-white">{model.recall}%</span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-500/10 text-green-500 rounded-full text-xs font-medium">
                      <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                      Active
                    </span>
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
