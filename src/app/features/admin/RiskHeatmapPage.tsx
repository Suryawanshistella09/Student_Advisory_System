import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { AdminPageHeader } from './AdminShared';
import { riskData } from './adminMockData';

function colorByRisk(value: number) {
  if (value >= 24) return 'bg-red-500/80 text-white';
  if (value >= 16) return 'bg-orange-400/85 text-white';
  return 'bg-emerald-400/85 text-emerald-950';
}

export function RiskHeatmapPage() {
  const sections = useMemo(() => Array.from(new Set(riskData.map((item) => item.section))), []);
  const semesters = useMemo(() => Array.from(new Set(riskData.map((item) => item.semester))), []);

  return (
    <div>
      <AdminPageHeader
        title="Risk Heatmap"
        description="Section-wise and semester-wise risk concentration for quick intervention planning."
      />

      <Card>
        <CardHeader>
          <CardTitle>Risk Grid</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <div className="min-w-[650px] grid gap-2" style={{ gridTemplateColumns: `140px repeat(${semesters.length}, minmax(90px, 1fr))` }}>
            <div />
            {semesters.map((semester) => (
              <p key={semester} className="text-xs sm:text-sm font-medium text-center text-slate-600 dark:text-slate-300">
                {semester}
              </p>
            ))}

            {sections.map((section) => (
              <div key={section} className="contents">
                <p className="text-sm font-medium flex items-center">{section}</p>
                {semesters.map((semester) => {
                  const cell = riskData.find((item) => item.section === section && item.semester === semester);
                  if (!cell) return <div key={`${section}-${semester}`} className="rounded-xl h-16 bg-slate-100 dark:bg-slate-900" />;

                  return (
                    <div
                      key={`${section}-${semester}`}
                      className={`rounded-xl h-16 grid place-items-center text-sm font-semibold cursor-default ${colorByRisk(cell.riskPct)}`}
                      title={`Risk ${cell.riskPct}% | High-risk students ${cell.highRiskCount}`}
                    >
                      {cell.riskPct}%
                    </div>
                  );
                })}
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-4 text-xs text-slate-600 dark:text-slate-300">
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-emerald-400 inline-block" /> Low</div>
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-orange-400 inline-block" /> Medium</div>
            <div className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-red-500 inline-block" /> High</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
