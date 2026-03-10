import type { ReactNode } from 'react';
import { useEffect, useMemo, useState } from 'react';
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LineElement,
  LinearScale,
  PointElement,
  Tooltip,
} from 'chart.js';
import { Bar, Line, Pie } from 'react-chartjs-2';
import { AlertTriangle, TrendingDown, TrendingUp, Users } from 'lucide-react';
import { getFacultyDashboard, getFacultyFilterOptions, type DashboardAnalytics } from './facultyService';

ChartJS.register(CategoryScale, LinearScale, BarElement, LineElement, PointElement, ArcElement, Tooltip, Legend);

export function FacultyDashboard() {
  const options = getFacultyFilterOptions();
  const [semester, setSemester] = useState(5);
  const [section, setSection] = useState('A');
  const [data, setData] = useState<DashboardAnalytics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const analytics = await getFacultyDashboard({ semester, section });
      setData(analytics);
      setLoading(false);
    };
    void load();
  }, [semester, section]);

  const chartData = useMemo(() => {
    if (!data) return null;

    const bar = {
      labels: data.subjectAverages.map((item) => item.subject),
      datasets: [
        {
          label: 'Class Average %',
          data: data.subjectAverages.map((item) => item.average),
          backgroundColor: ['#6366f1', '#4f46e5', '#3b82f6', '#06b6d4', '#14b8a6'],
          borderRadius: 8,
        },
      ],
    };

    const pie = {
      labels: data.attendanceDistribution.map((item) => item.label),
      datasets: [
        {
          data: data.attendanceDistribution.map((item) => item.value),
          backgroundColor: ['#10b981', '#f43f5e'],
        },
      ],
    };

    const line = {
      labels: data.trendData.map((item) => item.subject),
      datasets: [
        {
          label: 'Subject Performance Trend',
          data: data.trendData.map((item) => item.value),
          borderColor: '#6366f1',
          backgroundColor: 'rgba(99, 102, 241, 0.2)',
          tension: 0.35,
        },
      ],
    };

    return { bar, pie, line };
  }, [data]);

  return (
    <div className="space-y-5">
      <section className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-indigo-700 via-blue-700 to-cyan-700 text-white shadow-xl">
        <h1 className="text-3xl font-semibold">Faculty Dashboard</h1>
        <p className="text-blue-100 mt-2">Class-level analytics for data-driven academic intervention.</p>
      </section>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 grid md:grid-cols-2 gap-3">
        <Select label="Semester" value={semester} onChange={(v) => setSemester(Number(v))} options={options.semesters.map((item) => ({ label: `Semester ${item}`, value: item }))} />
        <Select label="Section" value={section} onChange={setSection} options={options.sections.map((item) => ({ label: `Section ${item}`, value: item }))} />
      </div>

      {!loading && data && (
        <>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <Metric title="Total Students" value={String(data.totalStudents)} />
            <Metric title="Class Average %" value={`${data.classAveragePct}%`} />
            <Metric title="Class Attendance %" value={`${data.classAttendancePct}%`} />
            <Metric title="Fail Count" value={String(data.failCount)} tone={data.failCount > 0 ? 'danger' : 'success'} />
            <Metric title="Risk Level" value={data.riskLevel} tone={data.riskLevel === 'High' ? 'danger' : data.riskLevel === 'Medium' ? 'warning' : 'success'} />
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            <Insight label="Marks Improvement" value={`${data.marksImprovementPct}%`} positive={data.marksImprovementPct >= 0} />
            <Insight label="Attendance Change" value={`${data.attendanceChangePct}%`} positive={data.attendanceChangePct >= 0} />
            <Insight label="GPA Difference" value={data.gpaDifference.toFixed(2)} positive={data.gpaDifference >= 0} />
          </div>

          {data.highFailureWarning && (
            <div className="rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-900/20 p-4 text-rose-700 dark:text-rose-300 flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" /> High Failure Risk in this subject
            </div>
          )}

          {chartData && (
            <div className="grid lg:grid-cols-2 gap-4">
              <ChartCard title="Subject-wise Class Averages">
                <Bar data={chartData.bar} />
              </ChartCard>

              <ChartCard title="Attendance Distribution">
                <div className="max-w-xs mx-auto"><Pie data={chartData.pie} /></div>
              </ChartCard>

              <ChartCard title="Subject Performance Trend" className="lg:col-span-2">
                <Line data={chartData.line} />
              </ChartCard>
            </div>
          )}
        </>
      )}

      {loading && <p className="text-sm text-slate-500">Loading class analytics...</p>}
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  options: Array<{ label: string; value: string | number }>;
}) {
  return (
    <label className="text-sm">
      <span className="text-slate-600 dark:text-slate-300">{label}</span>
      <select className="w-full mt-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2.5" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((option) => (
          <option key={String(option.value)} value={option.value}>{option.label}</option>
        ))}
      </select>
    </label>
  );
}

function Metric({ title, value, tone }: { title: string; value: string; tone?: 'danger' | 'warning' | 'success' }) {
  const toneClass = tone === 'danger' ? 'text-rose-600' : tone === 'warning' ? 'text-amber-600' : tone === 'success' ? 'text-emerald-600' : 'text-blue-600';

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
      <p className="text-sm text-slate-500">{title}</p>
      <p className={`text-2xl font-semibold mt-1 ${toneClass}`}>{value}</p>
    </div>
  );
}

function Insight({ label, value, positive }: { label: string; value: string; positive: boolean }) {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
      <p className="text-sm text-slate-500">{label}</p>
      <p className={`text-xl font-semibold mt-2 inline-flex items-center gap-1 ${positive ? 'text-emerald-600' : 'text-rose-600'}`}>
        {positive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />} {value}
      </p>
    </div>
  );
}

function ChartCard({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 ${className}`}>
      <h3 className="font-semibold mb-3 inline-flex items-center gap-2"><Users className="w-4 h-4 text-indigo-500" /> {title}</h3>
      {children}
    </div>
  );
}


