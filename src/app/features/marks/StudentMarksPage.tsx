import type { ReactNode } from 'react';
import { useEffect, useMemo, useState } from 'react';
import { BookOpenCheck, Sparkles } from 'lucide-react';
import { LoadingSkeleton } from '../../components/LoadingSkeleton';
import { getMarks } from '../../services/mockApi';
import { getGrade } from '../../utils/gradeCalculator';
import { calculateAverage } from './marksLogic';
import { useAuth } from '../../hooks/useAuth';
import type { MarkRecord } from '../../types';

export function StudentMarksPage() {
  const { user } = useAuth();
  const studentId = user?.studentId ?? 'STU001';
  const [data, setData] = useState<MarkRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const marks = await getMarks(studentId);
      setData(marks);
      setLoading(false);
    };
    void load();
  }, [studentId]);

  const overview = useMemo(() => {
    if (!data.length) return { avg: 0, grade: 'N/A' };
    const avg = Number((data.reduce((sum, item) => sum + calculateAverage(item), 0) / data.length).toFixed(1));
    return { avg, grade: getGrade(avg) };
  }, [data]);

  if (loading) return <LoadingSkeleton />;

  return (
    <div className="space-y-5">
      <section className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-fuchsia-600 via-violet-600 to-blue-600 text-white shadow-xl">
        <h1 className="text-3xl font-semibold">My Marks</h1>
        <p className="text-violet-100 mt-2">Academic performance report across all subjects.</p>
      </section>

      <div className="grid md:grid-cols-3 gap-4">
        <InfoCard label="Overall Average" value={`${overview.avg}%`} icon={<Sparkles className="w-4 h-4" />} />
        <InfoCard label="Overall Grade" value={overview.grade} icon={<BookOpenCheck className="w-4 h-4" />} />
        <InfoCard label="Total Subjects" value={String(data.length)} icon={<BookOpenCheck className="w-4 h-4" />} />
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 overflow-x-auto shadow-sm">
        <h2 className="font-semibold mb-4">Subject-wise Performance</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left border-b border-slate-200 dark:border-slate-800 text-slate-500">
              <th className="py-2">Subject</th>
              <th>Test1</th>
              <th>Test2</th>
              <th>Final</th>
              <th>Average</th>
              <th>Grade</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => {
              const avg = calculateAverage(item);
              return (
                <tr key={item.subjectCode} className="border-b border-slate-100 dark:border-slate-800">
                  <td className="py-3">{item.subjectName}</td>
                  <td>{item.test1}</td>
                  <td>{item.test2}</td>
                  <td>{item.finalExam}</td>
                  <td>{avg}</td>
                  <td><span className="px-2 py-1 rounded-full text-xs bg-blue-50 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300">{getGrade(avg)}</span></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function InfoCard({ label, value, icon }: { label: string; value: string; icon: ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm">
      <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 grid place-items-center mb-2">{icon}</div>
      <p className="text-sm text-slate-500">{label}</p>
      <p className="text-2xl font-semibold mt-1">{value}</p>
    </div>
  );
}


