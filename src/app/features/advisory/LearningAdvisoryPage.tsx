import type { ReactNode } from 'react';
import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  BrainCircuit,
  CheckCircle2,
  Clock4,
  Download,
  ListChecks,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import { LoadingSkeleton } from '../../components/LoadingSkeleton';
import { getAttendance, getDashboardStats, getMarks, getSemesterComparison } from '../../services/mockApi';
import { useAuth } from '../../hooks/useAuth';
import { generateAdvisory } from '../../utils/advisoryEngine';
import type { AdvisoryResult, MarkRecord, RiskResult, SemesterComparison } from '../../types';
import {
  buildRuleBreakdown,
  buildTrendInsight,
  buildWeeklyStudyPlan,
  downloadAdvisoryPdf,
  getConsequenceAlerts,
  getRiskTone,
  getStrengths,
} from './advisoryInsights';

interface AdvisoryViewModel {
  attendancePct: number;
  risk: RiskResult;
  result: AdvisoryResult;
  comparison: SemesterComparison;
  marks: MarkRecord[];
}

export function LearningAdvisoryPage() {
  const { user } = useAuth();
  const studentId = user?.studentId ?? 'STU001';
  const [data, setData] = useState<AdvisoryViewModel | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const [marks, attendance, stats, comparison] = await Promise.all([
        getMarks(studentId),
        getAttendance(studentId),
        getDashboardStats(studentId),
        getSemesterComparison(studentId),
      ]);
      const totalPresent = attendance.reduce((sum, a) => sum + a.present, 0);
      const totalClasses = attendance.reduce((sum, a) => sum + a.total, 0);
      const attendancePct = totalClasses ? (totalPresent / totalClasses) * 100 : 0;

      setData({
        attendancePct,
        risk: stats.risk,
        result: generateAdvisory({ marks, attendancePct, riskScore: stats.risk.score }),
        comparison,
        marks,
      });
      setLoading(false);
    };
    void load();
  }, [studentId]);

  const trend = useMemo(() => (data ? buildTrendInsight(data.comparison) : null), [data]);
  const ruleBreakdown = useMemo(
    () =>
      data
        ? buildRuleBreakdown({
            attendancePct: data.attendancePct,
            marks: data.marks,
            gpaDifference: data.comparison.gpaDifference,
            risk: data.risk,
          })
        : [],
    [data],
  );
  const weeklyPlan = useMemo(() => (data ? buildWeeklyStudyPlan(data.result) : []), [data]);
  const strengths = useMemo(() => (data ? getStrengths(data.marks) : []), [data]);
  const consequenceAlerts = useMemo(() => (data ? getConsequenceAlerts(data.risk) : []), [data]);

  if (loading || !data || !trend) return <LoadingSkeleton />;
  const riskTone = getRiskTone(data.risk.level);

  return (
    <div className="space-y-6">
      <section className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-fuchsia-600 via-violet-600 to-blue-600 dark:from-slate-900 dark:via-indigo-900 dark:to-slate-900 text-white shadow-xl border border-indigo-300/40 dark:border-slate-700">
        <div className="flex flex-wrap gap-3 items-start justify-between">
          <div>
            <h1 className="text-3xl font-semibold flex items-center gap-2"><BrainCircuit className="w-7 h-7" /> Learning Advisory</h1>
            <p className="text-violet-100 dark:text-slate-200 mt-2">AI-simulated recommendations tailored to your risk profile and semester trend.</p>
          </div>
          <button
            onClick={() =>
              downloadAdvisoryPdf({
                studentName: user?.name ?? 'Student',
                risk: data.risk,
                trend,
                recommendations: data.result.recommendations,
              })
            }
            className="inline-flex items-center gap-2 rounded-xl bg-white/95 dark:bg-slate-100 text-indigo-700 px-4 py-2 font-medium hover:bg-white"
          >
            <Download className="w-4 h-4" /> Download Advisory as PDF
          </button>
        </div>
      </section>

      <div className="grid lg:grid-cols-3 gap-5">
        <Card title="Risk Score Meter" icon={<ShieldAlert className="w-4 h-4" />}>
          <RiskMeter score={data.risk.score} level={data.risk.level} />
          <p className={`text-sm mt-2 font-medium ${riskTone.text}`}>{data.risk.level} Risk</p>
        </Card>

        <Card title="Performance Trend Insight" icon={<TrendingUp className="w-4 h-4" />}>
          <div className="text-sm space-y-2">
            <p className="flex items-center gap-2 font-semibold">
              {trend.direction === 'up' ? (
                <ArrowUpRight className="w-4 h-4 text-emerald-400" />
              ) : trend.direction === 'down' ? (
                <ArrowDownRight className="w-4 h-4 text-rose-400" />
              ) : (
                <TrendingUp className="w-4 h-4 text-slate-500 dark:text-slate-400" />
              )}
              <span className={trend.direction === 'up' ? 'text-emerald-500' : trend.direction === 'down' ? 'text-rose-500' : 'text-slate-500 dark:text-slate-300'}>
                {trend.changePct.toFixed(1)}%
              </span>
            </p>
            <p className="text-slate-700 dark:text-slate-300">{trend.summary}</p>
            <p className="text-slate-500 dark:text-slate-400">Attendance change: {data.comparison.attendanceChangePct.toFixed(1)}%</p>
            <p className="text-slate-500 dark:text-slate-400">GPA difference: {data.comparison.gpaDifference.toFixed(2)}</p>
          </div>
        </Card>

        <Card title="Advisory Logic Breakdown" icon={<ListChecks className="w-4 h-4" />}>
          <ul className="space-y-2 text-sm">
            {ruleBreakdown.map((rule) => (
              <li key={rule.label} className="rounded-lg border border-indigo-100 dark:border-slate-700 bg-indigo-50/70 dark:bg-slate-800/60 p-2">
                <p className="font-medium flex items-center gap-2">
                  {rule.triggered ? (
                    <AlertTriangle className="w-4 h-4 text-amber-400" />
                  ) : (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  )}
                  {rule.label}
                </p>
                <p className="text-slate-600 dark:text-slate-400 mt-1">{rule.detail}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-5">
        <Card title="Prioritized Subjects" icon={<ListChecks className="w-4 h-4" />}>
          <ul className="space-y-2 text-sm">
            {data.result.prioritizedSubjects.map((item) => (
              <li key={item.subject} className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                <span>{item.subject}</span>
                <strong>{item.score}%</strong>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Recommended Weekly Study Hours" icon={<Clock4 className="w-4 h-4" />}>
          <ul className="space-y-2 text-sm">
            {data.result.recommendedWeeklyHours.map((item) => (
              <li key={item.subject} className="flex justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                <span>{item.subject}</span>
                <strong>{item.hours} hrs</strong>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="Actionable Recommendations" icon={<BrainCircuit className="w-4 h-4" />}>
          <ul className="list-disc pl-5 space-y-2 text-sm">
            {data.result.recommendations.map((r, index) => (
              <li key={`${r}-${index}`}>{r}</li>
            ))}
          </ul>
        </Card>

        <Card title="Intervention Alerts" icon={<AlertTriangle className="w-4 h-4" />}>
          {data.result.interventionAlerts.length ? (
            <ul className="list-disc pl-5 space-y-2 text-sm text-rose-600">
              {data.result.interventionAlerts.map((alert, index) => (
                <li key={`${alert}-${index}`}>{alert}</li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-emerald-600">No critical intervention required this week.</p>
          )}
        </Card>
      </div>

      <Card title="Weekly Study Plan Schedule" icon={<Clock4 className="w-4 h-4" />}>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {weeklyPlan.map((day) => (
            <div key={day.day} className="rounded-xl border border-cyan-100 dark:border-slate-700 bg-cyan-50/70 dark:bg-slate-800/60 p-3">
              <p className="font-semibold text-sm mb-2">{day.day}</p>
              {!day.sessions.length ? (
                <p className="text-xs text-slate-500 dark:text-slate-400">Recovery / light revision day</p>
              ) : (
                <ul className="space-y-1 text-xs">
                  {day.sessions.map((session, index) => (
                    <li key={`${day.day}-${session.subject}-${index}`} className="flex justify-between">
                      <span>{session.subject}</span>
                      <span className="text-slate-600 dark:text-slate-300">{session.durationHours}h</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </Card>

      <div className="grid lg:grid-cols-2 gap-5">
        <Card title="Academic Strengths" icon={<CheckCircle2 className="w-4 h-4" />}>
          {strengths.length ? (
            <ul className="space-y-2 text-sm">
              {strengths.map((s) => (
                <li key={s.subject} className="flex justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
                  <span>{s.subject}</span>
                  <span className="text-emerald-400 font-semibold">{s.score}%</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-slate-600 dark:text-slate-300">No high-performing subjects yet. Focus on consistency this week.</p>
          )}
        </Card>

        <Card title="Consequence Alerts" icon={<AlertTriangle className="w-4 h-4" />}>
          {consequenceAlerts.length ? (
            <ul className="list-disc pl-5 space-y-2 text-sm text-rose-600 dark:text-rose-300">
              {consequenceAlerts.map((alert) => (
                <li key={alert}>{alert}</li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-emerald-600 dark:text-emerald-300">No immediate academic consequence alerts at current risk level.</p>
          )}
        </Card>
      </div>
    </div>
  );
}

function Card({ title, children, icon }: { title: string; children: ReactNode; icon: ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900 p-5 shadow-sm text-slate-900 dark:text-slate-100">
      <h2 className="font-semibold mb-3 flex items-center gap-2">{icon} {title}</h2>
      {children}
    </div>
  );
}

function RiskMeter({ score, level }: { score: number; level: RiskResult['level'] }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const progress = (Math.min(Math.max(score, 0), 100) / 100) * circumference;
  const tone = getRiskTone(level);

  return (
    <div className="flex items-center gap-4">
      <svg width="130" height="130" viewBox="0 0 130 130" className="shrink-0">
        <circle cx="65" cy="65" r={radius} fill="transparent" strokeWidth="12" className="stroke-slate-200 dark:stroke-slate-700" />
        <circle
          cx="65"
          cy="65"
          r={radius}
          fill="transparent"
          strokeWidth="12"
          strokeLinecap="round"
          className={tone.ring}
          style={{
            strokeDasharray: circumference,
            strokeDashoffset: circumference - progress,
            transform: 'rotate(-90deg)',
            transformOrigin: '50% 50%',
          }}
        />
        <text x="50%" y="50%" textAnchor="middle" dominantBaseline="middle" className="fill-slate-900 dark:fill-slate-100 text-2xl font-semibold">
          {score}
        </text>
      </svg>
      <div>
        <p className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${tone.bg} ${tone.text}`}>{level} Risk</p>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">Score range: 0-100</p>
      </div>
    </div>
  );
}

