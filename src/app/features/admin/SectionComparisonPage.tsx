import { useMemo, useState } from 'react';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { AdminPageHeader } from './AdminShared';
import { sections } from './adminMockData';

type Metric = 'gpa' | 'attendance' | 'risk';

const metricMeta: Record<Metric, { label: string; key: 'avgGpa' | 'attendance' | 'highRiskCount'; color: string }> = {
  gpa: { label: 'GPA', key: 'avgGpa', color: '#0891b2' },
  attendance: { label: 'Attendance %', key: 'attendance', color: '#4f46e5' },
  risk: { label: 'High Risk Count', key: 'highRiskCount', color: '#ef4444' },
};

export function SectionComparisonPage() {
  const [metric, setMetric] = useState<Metric>('gpa');

  const chartData = useMemo(
    () =>
      sections.map((item) => ({
        section: item.section.replace('Section ', ''),
        value: item[metricMeta[metric].key],
      })),
    [metric],
  );

  return (
    <div>
      <AdminPageHeader
        title="Section Comparison"
        description="Compare Section A, B, and C by academic and risk indicators."
      />

      <div className="grid gap-4 sm:grid-cols-3">
        {sections.map((item) => (
          <Card key={item.section}>
            <CardHeader>
              <CardTitle className="text-base">{item.section}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-sm">
              <p>Avg GPA: {item.avgGpa.toFixed(1)}</p>
              <p>Attendance: {item.attendance}%</p>
              <p>High Risk: {item.highRiskCount}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="mt-6">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Section Metrics Comparison</CardTitle>
          <div className="flex rounded-xl border border-slate-300 dark:border-slate-700 overflow-hidden">
            {(['gpa', 'attendance', 'risk'] as Metric[]).map((item) => (
              <button
                key={item}
                onClick={() => setMetric(item)}
                className={`px-3 py-1.5 text-sm ${
                  metric === item ? 'bg-cyan-100 text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {metricMeta[item].label}
              </button>
            ))}
          </div>
        </CardHeader>
        <CardContent className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="section" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill={metricMeta[metric].color} radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
