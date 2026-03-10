import { useEffect, useState } from 'react';
import { AlertTriangle, BookOpenCheck, GraduationCap, TrendingUp, UserRoundCheck, UsersRound } from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import {
  institutionSummary,
  riskDistribution,
  sectionPerformanceChart,
  semesterGpaTrend,
} from './adminMockData';
import { AdminLoadingState, AdminPageHeader, StatCard } from './AdminShared';

const riskColors = ['#10b981', '#f59e0b', '#ef4444'];

export function AdminDashboardOverviewPage() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const id = window.setTimeout(() => setLoading(false), 700);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div>
      <AdminPageHeader
        title="Institution Dashboard Overview"
        description="Consolidated academic health across students, faculty, and sections."
      />

      {loading ? (
        <AdminLoadingState />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <StatCard label="Total Students" value={institutionSummary.totalStudents} icon={<UsersRound className="w-4 h-4" />} tone="blue" />
          <StatCard label="Total Faculty" value={institutionSummary.totalFaculty} icon={<GraduationCap className="w-4 h-4" />} tone="teal" />
          <StatCard label="Overall GPA %" value={institutionSummary.overallGpaPct} suffix="%" icon={<TrendingUp className="w-4 h-4" />} tone="violet" />
          <StatCard label="Overall Attendance %" value={institutionSummary.overallAttendancePct} suffix="%" icon={<UserRoundCheck className="w-4 h-4" />} tone="emerald" />
          <StatCard label="High Risk Students" value={institutionSummary.highRiskStudents} icon={<AlertTriangle className="w-4 h-4" />} tone="rose" />
          <StatCard label="Total Backlogs" value={institutionSummary.totalBacklogs} icon={<BookOpenCheck className="w-4 h-4" />} tone="amber" />
        </div>
      )}

      <div className="grid gap-4 mt-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Semester GPA Trend</CardTitle>
          </CardHeader>
          <CardContent className="h-72 px-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={semesterGpaTrend}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.35} />
                <XAxis dataKey="semester" />
                <YAxis domain={[6.5, 8.2]} />
                <Tooltip />
                <Line type="monotone" dataKey="gpa" stroke="#0284c7" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Section-wise Performance</CardTitle>
          </CardHeader>
          <CardContent className="h-72 px-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sectionPerformanceChart}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.35} />
                <XAxis dataKey="section" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="gpa" fill="#0891b2" name="Avg GPA" />
                <Bar dataKey="attendance" fill="#4f46e5" name="Attendance %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Risk Distribution</CardTitle>
          </CardHeader>
          <CardContent className="h-72 px-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  dataKey="value"
                  outerRadius={110}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {riskDistribution.map((_, index) => (
                    <Cell key={`risk-cell-${index}`} fill={riskColors[index % riskColors.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
