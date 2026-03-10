import { useMemo, useState } from 'react';
import { format } from 'date-fns';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { EmptyState, AdminPageHeader } from './AdminShared';
import { auditLogs } from './adminMockData';

export function AuditLogsPage() {
  const [roleFilter, setRoleFilter] = useState<'All' | 'Faculty' | 'Student'>('All');
  const [dateFilter, setDateFilter] = useState('');

  const filtered = useMemo(
    () =>
      auditLogs.filter((log) => {
        const passRole = roleFilter === 'All' ? true : log.role === roleFilter;
        const passDate = dateFilter ? log.timestamp.startsWith(dateFilter) : true;
        return passRole && passDate;
      }),
    [roleFilter, dateFilter],
  );

  return (
    <div>
      <AdminPageHeader
        title="Audit Logs"
        description="Track timeline-level edits and actions by faculty and students."
      />

      <Card className="mb-4">
        <CardContent className="p-4 grid gap-3 sm:grid-cols-2">
          <select
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm"
            value={roleFilter}
            onChange={(event) => setRoleFilter(event.target.value as 'All' | 'Faculty' | 'Student')}
          >
            <option value="All">All Roles</option>
            <option value="Faculty">Faculty</option>
            <option value="Student">Student</option>
          </select>
          <input
            type="date"
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2 text-sm"
            value={dateFilter}
            onChange={(event) => setDateFilter(event.target.value)}
          />
        </CardContent>
      </Card>

      {filtered.length === 0 ? (
        <EmptyState message="No logs found for selected filters." />
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>Activity Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="max-h-[500px] overflow-y-auto pr-1 space-y-3">
              {filtered.map((log) => (
                <div key={log.id} className="border border-slate-200 dark:border-slate-700 rounded-xl p-3">
                  <p className="text-xs text-slate-500 dark:text-slate-400">{format(new Date(log.timestamp), 'MMM d, yyyy - hh:mm a')}</p>
                  <p className="mt-1 text-sm font-medium">{log.actionType}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{log.role}</p>
                  <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">{log.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
