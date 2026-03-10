import type { AdvisoryResult, MarkRecord, RiskResult, SemesterComparison } from '../../types';

export interface AdvisoryRuleTrigger {
  label: string;
  triggered: boolean;
  detail: string;
}

export interface TrendInsight {
  changePct: number;
  direction: 'up' | 'down' | 'flat';
  summary: string;
}

export interface StudySession {
  subject: string;
  durationHours: number;
}

export interface DailyStudyPlan {
  day: string;
  sessions: StudySession[];
}

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

const average = (mark: MarkRecord) => (mark.test1 + mark.test2 + mark.finalExam) / 3;

export function getRiskTone(level: RiskResult['level']) {
  if (level === 'High') return { text: 'text-rose-400', ring: 'stroke-rose-500', bg: 'bg-rose-500/15' };
  if (level === 'Medium') return { text: 'text-amber-400', ring: 'stroke-amber-500', bg: 'bg-amber-500/15' };
  return { text: 'text-emerald-400', ring: 'stroke-emerald-500', bg: 'bg-emerald-500/15' };
}

export function buildRuleBreakdown(input: {
  attendancePct: number;
  marks: MarkRecord[];
  gpaDifference: number;
  risk: RiskResult;
}): AdvisoryRuleTrigger[] {
  const weakSubjects = input.marks.filter((m) => average(m) < 50);
  const gpaDropped = input.gpaDifference < 0;

  return [
    {
      label: 'Attendance below 75%',
      triggered: input.attendancePct < 75,
      detail: `Current attendance: ${input.attendancePct.toFixed(1)}%`,
    },
    {
      label: 'Weak subject below 50%',
      triggered: weakSubjects.length > 0,
      detail: weakSubjects.length
        ? `Subjects: ${weakSubjects.map((m) => m.subjectName).join(', ')}`
        : 'No subject below 50%',
    },
    {
      label: 'GPA drop detected',
      triggered: gpaDropped,
      detail: `GPA difference: ${input.gpaDifference.toFixed(2)}`,
    },
    {
      label: 'High risk score',
      triggered: input.risk.level === 'High',
      detail: `Risk score: ${input.risk.score}/100`,
    },
  ];
}

export function buildTrendInsight(comparison: SemesterComparison): TrendInsight {
  const changePct = comparison.marksImprovementPct;
  if (changePct > 0) {
    return {
      changePct,
      direction: 'up',
      summary: `Performance improved by ${changePct.toFixed(1)}% compared to previous semester.`,
    };
  }

  if (changePct < 0) {
    return {
      changePct,
      direction: 'down',
      summary: `Performance declined by ${Math.abs(changePct).toFixed(1)}% compared to previous semester.`,
    };
  }

  return {
    changePct: 0,
    direction: 'flat',
    summary: 'Performance is stable compared to previous semester.',
  };
}

export function buildWeeklyStudyPlan(advisory: AdvisoryResult): DailyStudyPlan[] {
  const plan = days.map((day) => ({ day, sessions: [] as StudySession[] }));
  const activeDays = [0, 1, 2, 3, 4, 5];
  let dayPointer = 0;

  advisory.recommendedWeeklyHours.forEach((entry) => {
    let remaining = entry.hours;

    while (remaining > 0) {
      const duration = Number(Math.min(2, remaining).toFixed(1));
      const dayIndex = activeDays[dayPointer % activeDays.length];
      plan[dayIndex].sessions.push({ subject: entry.subject, durationHours: duration });
      remaining = Number((remaining - duration).toFixed(1));
      dayPointer += 1;
    }
  });

  return plan;
}

export function getStrengths(marks: MarkRecord[]) {
  return marks
    .map((m) => ({ subject: m.subjectName, score: Number(average(m).toFixed(1)) }))
    .filter((m) => m.score >= 80)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

export function getConsequenceAlerts(risk: RiskResult): string[] {
  if (risk.level !== 'High') return [];
  return [
    'Sustained high risk may lead to internal exam detention.',
    'Back-to-back weak performance can reduce final GPA trajectory.',
    'Mandatory faculty-parent intervention may be initiated.',
  ];
}

export function downloadAdvisoryPdf(input: {
  studentName: string;
  risk: RiskResult;
  trend: TrendInsight;
  recommendations: string[];
}) {
  const popup = window.open('', '_blank', 'width=900,height=700');
  if (!popup) return;

  popup.document.write(`
    <html>
      <head>
        <title>Learning Advisory Report</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 24px; color: #111827; }
          h1 { margin-bottom: 4px; }
          .meta { color: #4b5563; margin-bottom: 20px; }
          .card { border: 1px solid #e5e7eb; border-radius: 10px; padding: 14px; margin-bottom: 12px; }
          ul { margin-top: 8px; }
        </style>
      </head>
      <body>
        <h1>Learning Advisory Report</h1>
        <p class="meta">Student: ${input.studentName}</p>
        <div class="card"><strong>Risk:</strong> ${input.risk.level} (${input.risk.score}/100)</div>
        <div class="card"><strong>Trend:</strong> ${input.trend.summary}</div>
        <div class="card">
          <strong>Recommendations</strong>
          <ul>${input.recommendations.map((r) => `<li>${r}</li>`).join('')}</ul>
        </div>
      </body>
    </html>
  `);
  popup.document.close();
  popup.focus();
  popup.print();
}
