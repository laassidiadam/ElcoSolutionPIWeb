import { FileText, Plus, Search, Filter, Clock, CheckCircle, XCircle } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../../components/ui/dialog';
import { Label } from '../../components/ui/label';
import { Textarea } from '../../components/ui/textarea';

interface Reclamation {
  id: string;
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  status: 'pending' | 'in_progress' | 'resolved' | 'rejected';
  createdBy: string;
  createdAt: string;
  line?: string;
  category: string;
}

export function ReclamationsPage() {
  const { user } = useAuth();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const isManager = user?.role !== 'super_admin';

  const reclamations: Reclamation[] = [
    {
      id: 'REC-1024',
      title: 'PCB Inspection Camera Malfunction',
      description: 'Camera on Line 3 is producing blurry images affecting quality inspection accuracy',
      priority: 'high',
      status: 'pending',
      createdBy: 'Maria Garcia',
      createdAt: '10 min ago',
      line: 'Line 3',
      category: 'Equipment',
    },
    {
      id: 'REC-1023',
      title: 'SMT Machine Speed Calibration',
      description: 'SMT-02 running slower than specification. Need recalibration',
      priority: 'medium',
      status: 'in_progress',
      createdBy: 'Alex Johnson',
      createdAt: '1 hour ago',
      line: 'Line 1',
      category: 'Maintenance',
    },
    {
      id: 'REC-1022',
      title: 'Material Quality Issue',
      description: 'Recent batch of resistors showing higher failure rate',
      priority: 'high',
      status: 'in_progress',
      createdBy: 'David Kim',
      createdAt: '2 hours ago',
      category: 'Materials',
    },
    {
      id: 'REC-1021',
      title: 'Production Line Safety Concern',
      description: 'Emergency stop button on Line 5 has delayed response',
      priority: 'high',
      status: 'resolved',
      createdBy: 'Lisa Wang',
      createdAt: '1 day ago',
      line: 'Line 5',
      category: 'Safety',
    },
    {
      id: 'REC-1020',
      title: 'Software Update Request',
      description: 'Request to update inspection software for better defect detection',
      priority: 'low',
      status: 'pending',
      createdBy: 'Tom Brown',
      createdAt: '2 days ago',
      category: 'Software',
    },
  ];

  const getPriorityBadge = (priority: string) => {
    const variants = {
      low: 'secondary',
      medium: 'default',
      high: 'destructive',
    };
    return variants[priority as keyof typeof variants] || 'default';
  };

  const getStatusConfig = (status: string) => {
    const configs = {
      pending: { icon: Clock, color: 'text-amber-500', bg: 'bg-amber-500/10' },
      in_progress: { icon: Clock, color: 'text-blue-500', bg: 'bg-blue-500/10' },
      resolved: { icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-500/10' },
      rejected: { icon: XCircle, color: 'text-red-500', bg: 'bg-red-500/10' },
    };
    return configs[status as keyof typeof configs];
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            Reclamations
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Submit and track production issues and requests
          </p>
        </div>
        {!isManager && (
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-[var(--brand-teal)] hover:bg-[var(--brand-teal-hover)]">
                <Plus className="w-4 h-4 mr-2" />
                New Reclamation
              </Button>
            </DialogTrigger>
          <DialogContent className="dark:bg-slate-800 max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Reclamation</DialogTitle>
              <DialogDescription>
                Submit an issue or request for review
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <Label htmlFor="title">Title</Label>
                <Input id="title" placeholder="Brief description of the issue" className="mt-2 dark:bg-slate-900" />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea 
                  id="description" 
                  placeholder="Detailed description of the issue or request" 
                  className="mt-2 dark:bg-slate-900 min-h-[120px]"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="category">Category</Label>
                  <select id="category" className="w-full mt-2 px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg">
                    <option>Equipment</option>
                    <option>Maintenance</option>
                    <option>Materials</option>
                    <option>Safety</option>
                    <option>Software</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="priority">Priority</Label>
                  <select id="priority" className="w-full mt-2 px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg">
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                  </select>
                </div>
              </div>
              <div>
                <Label htmlFor="line">Production Line (Optional)</Label>
                <select id="line" className="w-full mt-2 px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg">
                  <option value="">Select a line...</option>
                  <option>Line 1</option>
                  <option>Line 2</option>
                  <option>Line 3</option>
                  <option>Line 4</option>
                  <option>Line 5</option>
                  <option>Line 6</option>
                </select>
              </div>
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)} className="flex-1">
                Cancel
              </Button>
              <Button onClick={() => setIsDialogOpen(false)} className="flex-1 bg-[var(--brand-teal)] hover:bg-[var(--brand-teal-hover)]">
                Submit Reclamation
              </Button>
            </div>
          </DialogContent>
        </Dialog>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 dark:bg-slate-800 dark:border-slate-700">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Total</p>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{reclamations.length}</p>
        </Card>
        <Card className="p-4 dark:bg-slate-800 dark:border-slate-700">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Pending</p>
          <p className="text-2xl font-bold text-amber-500">
            {reclamations.filter(r => r.status === 'pending').length}
          </p>
        </Card>
        <Card className="p-4 dark:bg-slate-800 dark:border-slate-700">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">In Progress</p>
          <p className="text-2xl font-bold text-blue-500">
            {reclamations.filter(r => r.status === 'in_progress').length}
          </p>
        </Card>
        <Card className="p-4 dark:bg-slate-800 dark:border-slate-700">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Resolved</p>
          <p className="text-2xl font-bold text-green-500">
            {reclamations.filter(r => r.status === 'resolved').length}
          </p>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4 dark:bg-slate-800 dark:border-slate-700">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder="Search reclamations..."
              className="pl-10 dark:bg-slate-900 dark:border-slate-700"
            />
          </div>
          <Button variant="outline" className="dark:border-slate-700">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
        </div>
      </Card>

      {/* Reclamations List */}
      <div className="space-y-4">
        {reclamations.map((rec) => {
          const statusConfig = getStatusConfig(rec.status);
          const StatusIcon = statusConfig.icon;

          return (
            <Card key={rec.id} className="p-6 dark:bg-slate-800 dark:border-slate-700 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${statusConfig.bg} flex-shrink-0`}>
                  <FileText className={`w-6 h-6 ${statusConfig.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-slate-900 dark:text-white">{rec.title}</h3>
                        <Badge variant={getPriorityBadge(rec.priority)}>
                          {rec.priority}
                        </Badge>
                      </div>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{rec.description}</p>
                    </div>
                    <span className="font-mono text-sm font-medium text-[var(--brand-teal)]">{rec.id}</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                    <div className="flex items-center gap-2">
                      <StatusIcon className={`w-4 h-4 ${statusConfig.color}`} />
                      <span className="text-sm text-slate-600 dark:text-slate-400">
                        {rec.status.replace('_', ' ')}
                      </span>
                    </div>
                    <span className="text-sm text-slate-600 dark:text-slate-400">
                      Created by <span className="font-medium text-slate-900 dark:text-white">{rec.createdBy}</span>
                    </span>
                    <span className="text-sm text-slate-500">{rec.createdAt}</span>
                    {rec.line && (
                      <Badge variant="outline" className="dark:border-slate-600">
                        {rec.line}
                      </Badge>
                    )}
                    <Badge variant="secondary">{rec.category}</Badge>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
