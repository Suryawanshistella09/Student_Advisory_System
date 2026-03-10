import type { SemesterComparison } from '../../types';

export interface ComparisonSignal {
  label: string;
  trend: 'up' | 'down';
  value: string;
}

export function buildComparisonSignals(data: SemesterComparison): ComparisonSignal[] {
  return [
    {
      label: 'Marks Improvement',
      trend: data.marksImprovementPct >= 0 ? 'up' : 'down',
      value: `${data.marksImprovementPct.toFixed(1)}%`,
    },
    {
      label: 'Attendance Change',
      trend: data.attendanceChangePct >= 0 ? 'up' : 'down',
      value: `${data.attendanceChangePct.toFixed(1)}%`,
    },
    {
      label: 'GPA Difference',
      trend: data.gpaDifference >= 0 ? 'up' : 'down',
      value: data.gpaDifference.toFixed(1),
    },
  ];
}
