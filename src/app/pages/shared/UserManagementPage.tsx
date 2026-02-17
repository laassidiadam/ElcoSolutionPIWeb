import { useState } from 'react';
import { Users, Plus, Search, Edit, Trash2, Mail, CheckCircle, XCircle } from 'lucide-react';
import { Card } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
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

export function UserManagementPage() {
  const { user } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');

  // Super Admin manages Responsables
  // Responsable manages Engineers and Technicians
  const isSuperAdmin = user?.role === 'super_admin';

  const responsables = [
    { id: '1', name: 'John Doe', email: 'john@factory.com', lines: 4, status: 'active', lastActive: '2 min ago' },
    { id: '2', name: 'Sarah Miller', email: 'sarah@factory.com', lines: 6, status: 'active', lastActive: '5 min ago' },
    { id: '3', name: 'Mike Chen', email: 'mike@factory.com', lines: 5, status: 'active', lastActive: '1 hour ago' },
    { id: '4', name: 'Emma Wilson', email: 'emma@factory.com', lines: 3, status: 'inactive', lastActive: '2 days ago' },
  ];

  const teamMembers = [
    { id: '1', name: 'Alex Johnson', email: 'alex@factory.com', role: 'Engineer', status: 'active', tasks: 5, shift: 'Morning', productLine: 'L1' },
    { id: '2', name: 'Maria Garcia', email: 'maria@factory.com', role: 'Technician', status: 'active', tasks: 3, shift: 'Morning', productLine: 'L2' },
    { id: '3', name: 'David Kim', email: 'david@factory.com', role: 'Engineer', status: 'break', tasks: 4, shift: 'Morning', productLine: 'L1' },
    { id: '4', name: 'Lisa Wang', email: 'lisa@factory.com', role: 'Technician', status: 'active', tasks: 6, shift: 'Morning', productLine: 'L3' },
    { id: '5', name: 'Tom Brown', email: 'tom@factory.com', role: 'Engineer', status: 'active', tasks: 2, shift: 'Evening', productLine: 'L4' },
    { id: '6', name: 'Anna Lee', email: 'anna@factory.com', role: 'Technician', status: 'inactive', tasks: 0, shift: 'Evening', productLine: null },
  ];

  const productLines = [
    { id: 'L1', name: 'SMT Assembly Line 1' },
    { id: 'L2', name: 'SMT Assembly Line 2' },
    { id: 'L3', name: 'THT Assembly Line' },
    { id: 'L4', name: 'AOI Inspection Line' },
    { id: 'L5', name: 'Testing & Verification' },
    { id: 'L6', name: 'Packaging Line' },
  ];

  const users = isSuperAdmin ? responsables : teamMembers;
  const userType = isSuperAdmin ? 'Responsable' : 'Team Member';

  const searchLower = searchTerm.toLowerCase();

  const filteredResponsables = responsables.filter((r) => {
    const matchesSearch =
      r.name.toLowerCase().includes(searchLower) ||
      r.email.toLowerCase().includes(searchLower);
    const matchesStatus =
      statusFilter === 'all' ? true : r.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredTeamMembers = teamMembers.filter((m) => {
    const matchesSearch =
      m.name.toLowerCase().includes(searchLower) ||
      m.email.toLowerCase().includes(searchLower) ||
      (m.role?.toLowerCase().includes(searchLower) ?? false);
    const matchesStatus =
      statusFilter === 'all'
        ? true
        : statusFilter === 'active'
          ? m.status === 'active'
          : m.status === 'inactive';
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
            {isSuperAdmin ? 'Responsable Management' : 'Team Management'}
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            {isSuperAdmin ? 'Manage production managers and permissions' : 'Manage engineers and technicians'}
          </p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[var(--brand-teal)] hover:bg-[var(--brand-teal-hover)]">
              <Plus className="w-4 h-4 mr-2" />
              Add {userType}
            </Button>
          </DialogTrigger>
          <DialogContent className="dark:bg-slate-800">
            <DialogHeader>
              <DialogTitle>Add New {userType}</DialogTitle>
              <DialogDescription>
                Create a new {userType.toLowerCase()} account
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="Enter full name" className="mt-2 dark:bg-slate-900" />
              </div>
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" placeholder="user@factory.com" className="mt-2 dark:bg-slate-900" />
              </div>
              {!isSuperAdmin && (
                <>
                  <div>
                    <Label htmlFor="role">Role</Label>
                    <select id="role" className="w-full mt-2 px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg">
                      <option>Engineer</option>
                      <option>Technician</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="shift">Shift</Label>
                    <select id="shift" className="w-full mt-2 px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg">
                      <option>Morning (08:00 - 16:00)</option>
                      <option>Evening (16:00 - 24:00)</option>
                      <option>Night (00:00 - 08:00)</option>
                    </select>
                  </div>
                  <div>
                    <Label htmlFor="productLine">Product Line</Label>
                    <select
                      id="productLine"
                      className="w-full mt-2 px-3 py-2 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Select a production line
                      </option>
                      {productLines.map((line) => (
                        <option key={line.id} value={line.id}>
                          {line.id} - {line.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </>
              )}
              {isSuperAdmin && (
                <div>
                  <Label htmlFor="lines">Production Lines</Label>
                  <Input id="lines" type="number" placeholder="Number of lines to manage" className="mt-2 dark:bg-slate-900" />
                </div>
              )}
            </div>
            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setIsDialogOpen(false)} className="flex-1">
                Cancel
              </Button>
              <Button onClick={() => setIsDialogOpen(false)} className="flex-1 bg-[var(--brand-teal)] hover:bg-[var(--brand-teal-hover)]">
                Create Account
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4 dark:bg-slate-800 dark:border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-[rgba(15,23,42,0.04)] dark:bg-slate-900">
                <Users className="w-4 h-4 text-slate-600 dark:text-slate-300" />
              </span>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Total {userType}s
              </p>
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-900 dark:text-white">{users.length}</p>
        </Card>
        <Card
          role="button"
          tabIndex={0}
          onClick={() => setStatusFilter(statusFilter === 'active' ? 'all' : 'active')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setStatusFilter(statusFilter === 'active' ? 'all' : 'active');
            }
          }}
          className={`p-4 cursor-pointer transition-colors dark:bg-slate-800 dark:border-slate-700 ${
            statusFilter === 'active'
              ? 'border-[var(--brand-teal)] bg-[rgba(0,169,157,0.06)]'
              : ''
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-emerald-500/10 text-emerald-500">
                <CheckCircle className="w-4 h-4" />
              </span>
              <p className="text-sm text-slate-600 dark:text-slate-400">Active</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-emerald-500">
            {users.filter(u => u.status === 'active').length}
          </p>
        </Card>
        <Card
          role="button"
          tabIndex={0}
          onClick={() => setStatusFilter(statusFilter === 'inactive' ? 'all' : 'inactive')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setStatusFilter(statusFilter === 'inactive' ? 'all' : 'inactive');
            }
          }}
          className={`p-4 cursor-pointer transition-colors dark:bg-slate-800 dark:border-slate-700 ${
            statusFilter === 'inactive'
              ? 'border-slate-500 bg-slate-500/10'
              : ''
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="p-2 rounded-lg bg-slate-500/10 text-slate-500">
                <XCircle className="w-4 h-4" />
              </span>
              <p className="text-sm text-slate-600 dark:text-slate-400">Inactive</p>
            </div>
          </div>
          <p className="text-2xl font-bold text-slate-500">
            {users.filter(u => u.status === 'inactive').length}
          </p>
        </Card>
        <Card className="p-4 dark:bg-slate-800 dark:border-slate-700">
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
            {isSuperAdmin ? 'Total Lines' : 'Active Tasks'}
          </p>
          <p className="text-2xl font-bold text-[var(--brand-teal)]">
            {isSuperAdmin 
              ? responsables.reduce((sum, r) => sum + r.lines, 0)
              : teamMembers.filter(m => m.status === 'active').reduce((sum, m) => sum + m.tasks, 0)
            }
          </p>
        </Card>
      </div>

      {/* Users Table */}
      <Card className="p-6 dark:bg-slate-800 dark:border-slate-700">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <Input
              placeholder={`Search ${userType.toLowerCase()}s...`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 dark:bg-slate-900 dark:border-slate-700"
            />
          </div>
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
                {isSuperAdmin ? (
                  <>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                      Production Lines
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                      Last Active
                    </th>
                  </>
                ) : (
                  <>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                      Role
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                      Shift
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                      Product Line
                    </th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                      Tasks
                    </th>
                  </>
                )}
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-600 dark:text-slate-400">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {isSuperAdmin ? (
                filteredResponsables.map((resp) => (
                  <tr key={resp.id} className="border-b border-slate-200 dark:border-slate-700">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-[var(--brand-teal)] to-[var(--brand-blue)] rounded-full flex items-center justify-center shadow-sm">
                          <span className="text-white font-semibold text-sm">
                            {resp.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <span className="font-medium text-slate-900 dark:text-white">{resp.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-slate-600 dark:text-slate-400">{resp.email}</td>
                    <td className="py-4 px-4 text-sm text-slate-900 dark:text-white">{resp.lines} lines</td>
                    <td className="py-4 px-4 text-sm text-slate-600 dark:text-slate-400">{resp.lastActive}</td>
                    <td className="py-4 px-4">
                      <Badge variant={resp.status === 'active' ? 'default' : 'secondary'}>
                        {resp.status}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Mail className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                filteredTeamMembers.map((member) => (
                  <tr key={member.id} className="border-b border-slate-200 dark:border-slate-700">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-[var(--brand-teal)] to-[var(--brand-blue)] rounded-full flex items-center justify-center shadow-sm">
                          <span className="text-white font-semibold text-sm">
                            {member.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <span className="font-medium text-slate-900 dark:text-white">{member.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4 text-sm text-slate-600 dark:text-slate-400">{member.email}</td>
                    <td className="py-4 px-4 text-sm text-slate-900 dark:text-white">{member.role}</td>
                    <td className="py-4 px-4 text-sm text-slate-600 dark:text-slate-400">{member.shift}</td>
                    <td className="py-4 px-4">
                      <select 
                        className="px-2 py-1 text-sm bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 rounded-lg text-slate-900 dark:text-white"
                        defaultValue={member.productLine || ''}
                      >
                        <option value="">None</option>
                        {productLines.map((line) => (
                          <option key={line.id} value={line.id}>{line.id} - {line.name}</option>
                        ))}
                      </select>
                    </td>
                    <td className="py-4 px-4 text-sm text-slate-900 dark:text-white">{member.tasks}</td>
                    <td className="py-4 px-4">
                      <Badge variant={member.status === 'active' ? 'default' : 'secondary'}>
                        {member.status}
                      </Badge>
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-red-500 hover:text-red-600">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
