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
import type { AttendanceRecord, MarkRecord } from '../../types';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
);

interface PerformanceChartsProps {
  marks: MarkRecord[];
  attendance: AttendanceRecord[];
}

export function PerformanceCharts({ marks, attendance }: PerformanceChartsProps) {
  const labels = marks.map((m) => m.subjectName);
  const subjectAverages = marks.map((m) => Number(((m.test1 + m.test2 + m.finalExam) / 3).toFixed(1)));

  const lineData = {
    labels,
    datasets: [
      {
        label: 'Performance Trend',
        data: subjectAverages,
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37, 99, 235, 0.2)',
      },
    ],
  };

  const barData = {
    labels,
    datasets: [
      {
        label: 'Subject Comparison',
        data: subjectAverages,
        backgroundColor: ['#3b82f6', '#06b6d4', '#6366f1', '#14b8a6', '#f59e0b'],
      },
    ],
  };

  const totalPresent = attendance.reduce((sum, item) => sum + item.present, 0);
  const totalClasses = attendance.reduce((sum, item) => sum + item.total, 0);
  const totalAbsent = Math.max(totalClasses - totalPresent, 0);

  const pieData = {
    labels: ['Present', 'Absent'],
    datasets: [
      {
        data: [totalPresent, totalAbsent],
        backgroundColor: ['#10b981', '#ef4444'],
      },
    ],
  };

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4">
        <h3 className="font-semibold mb-3">Line Trend</h3>
        <Line data={lineData} />
      </div>

      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4">
        <h3 className="font-semibold mb-3">Bar Comparison</h3>
        <Bar data={barData} />
      </div>

      <div className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 lg:col-span-2">
        <h3 className="font-semibold mb-3">Attendance Breakdown</h3>
        <div className="max-w-xs">
          <Pie data={pieData} />
        </div>
      </div>
    </div>
  );
}
