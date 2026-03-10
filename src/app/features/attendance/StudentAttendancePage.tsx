import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, TrendingUp } from 'lucide-react';
import { LoadingSkeleton } from '../../components/LoadingSkeleton';
import { getAttendance } from '../../services/mockApi';
import { useAuth } from '../../hooks/useAuth';
import type { AttendanceRecord } from '../../types';

export function StudentAttendancePage() {
  const { user } = useAuth();
  const studentId = user?.studentId ?? 'STU001';
  const [rows, setRows] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await getAttendance(studentId);
      setRows(data);
      setLoading(false);
    };
    void load();
  }, [studentId]);

  const summary = useMemo(() => {
    const present = rows.reduce((sum, r) => sum + r.present, 0);
    const total = rows.reduce((sum, r) => sum + r.total, 0);
    const pct = total ? Number(((present / total) * 100).toFixed(1)) : 0;
    return { present, total, pct };
  }, [rows]);

  if (loading) return <LoadingSkeleton />;

  return (
    <div className="space-y-5">
      <section className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white shadow-xl">
        <h1 className="text-3xl font-semibold">My Attendance</h1>
        <p className="text-emerald-100 mt-2">Track your class attendance records and trends.</p>
      </section>

      <div className="grid md:grid-cols-3 gap-4">
        <Card title="Total Present" value={String(summary.present)} />
        <Card title="Total Classes" value={String(summary.total)} />
        <Card title="Attendance Rate" value={`${summary.pct}%`} highlight={summary.pct >= 75} />
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 overflow-x-auto shadow-sm">
        <h2 className="font-semibold mb-4">Subject-wise Attendance</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b border-slate-200 dark:border-slate-800 text-slate-500">
              <th className="py-2">Subject</th>
              <th>Present</th>
              <th>Total</th>
              <th>Percentage</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const pct = Number(((row.present / Math.max(row.total, 1)) * 100).toFixed(1));
              return (
                <tr key={row.subjectCode} className="border-b border-slate-100 dark:border-slate-800">
                  <td className="py-3">{row.subjectName}</td>
                  <td>{row.present}</td>
                  <td>{row.total}</td>
                  <td className={pct < 75 ? 'text-rose-600' : 'text-emerald-600'}>{pct}%</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function Card({ title, value, highlight }: { title: string; value: string; highlight?: boolean }) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm">
      <p className="text-sm text-slate-500">{title}</p>
      <p className={`text-2xl font-semibold mt-2 flex items-center gap-2 ${highlight === false ? 'text-rose-600' : 'text-emerald-600'}`}>
        {highlight === false ? <TrendingUp className="w-4 h-4 rotate-180" /> : <CheckCircle2 className="w-4 h-4" />}
        {value}
      </p>
    </div>
  );
}

