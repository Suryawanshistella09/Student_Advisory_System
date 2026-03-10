import { useEffect, useMemo, useState } from 'react';
import { Activity, ArrowDownRight, ArrowUpRight, ShieldAlert } from 'lucide-react';
import { LoadingSkeleton } from '../../components/LoadingSkeleton';
import { getAttendance, getDashboardStats, getMarks, getSemesterComparison } from '../../services/mockApi';
import { useAuth } from '../../hooks/useAuth';
import type { AttendanceRecord, DashboardStats, MarkRecord, SemesterComparison } from '../../types';
import { PerformanceCharts } from '../analytics/PerformanceCharts';
import { buildComparisonSignals } from '../analytics/comparisonEngine';

export function DashboardPage() {
  const { user } = useAuth();
  const studentId = user?.studentId ?? 'STU001';
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [marks, setMarks] = useState<MarkRecord[]>([]);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [comparison, setComparison] = useState<SemesterComparison | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const [s, m, a, c] = await Promise.all([
        getDashboardStats(studentId),
        getMarks(studentId),
        getAttendance(studentId),
        getSemesterComparison(studentId),
      ]);
      setStats(s);
      setMarks(m);
      setAttendance(a);
      setComparison(c);
      setLoading(false);
    };
    void load();
  }, [studentId]);

  const signals = useMemo(() => (comparison ? buildComparisonSignals(comparison) : []), [comparison]);

  if (loading || !stats || !comparison) {
    return <LoadingSkeleton />;
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-600 text-white shadow-xl">
        <div className="flex flex-wrap justify-between gap-4 items-center">
          <div>
            <p className="text-blue-100 text-sm">Analytics Overview</p>
            <h1 className="text-3xl font-semibold mt-1">Performance Dashboard</h1>
          </div>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/20">
            <ShieldAlert className="w-4 h-4" /> Risk: {stats.risk.level}
          </span>
        </div>
      </section>

      <div className="grid md:grid-cols-4 gap-4">
        <StatCard title="Average Marks" value={`${stats.avgMarksPct}%`} />
        <StatCard title="Attendance" value={`${stats.attendancePct}%`} />
        <StatCard title="Current GPA" value={stats.currentGpa.toFixed(1)} />
        <StatCard title="Risk Score" value={String(stats.risk.score)} tone={stats.risk.level} />
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <h2 className="font-semibold mb-4 text-lg">Improvement Insights</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {signals.map((signal) => (
            <div key={signal.label} className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-4">
              <p className="text-xs uppercase tracking-wide text-slate-500">{signal.label}</p>
              <p className={`mt-2 text-xl font-semibold flex items-center gap-1 ${signal.trend === 'up' ? 'text-emerald-600' : 'text-rose-600'}`}>
                {signal.trend === 'up' ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                {signal.value}
              </p>
            </div>
          ))}
        </div>
        <p className="text-sm mt-4 text-slate-600 dark:text-slate-300">{comparison.insight}</p>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5">
        <h2 className="font-semibold mb-4 text-lg flex items-center gap-2"><Activity className="w-5 h-5 text-blue-600" /> Visual Analytics</h2>
        <PerformanceCharts marks={marks} attendance={attendance} />
      </div>
    </div>
  );
}

function StatCard({ title, value, tone }: { title: string; value: string; tone?: 'Low' | 'Medium' | 'High' }) {
  const toneClass = tone === 'High' ? 'text-rose-600' : tone === 'Medium' ? 'text-amber-600' : tone === 'Low' ? 'text-emerald-600' : 'text-blue-600';

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm">
      <p className="text-sm text-slate-500">{title}</p>
      <p className={`text-2xl font-semibold mt-2 ${toneClass}`}>{value}</p>
    </div>
  );
}

