import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { AlertCircle } from 'lucide-react';
import { Card, CardContent } from '../../components/ui/card';
import { Skeleton } from '../../components/ui/skeleton';
import { cn } from '../../components/ui/utils';

export function AdminPageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-indigo-500/20 p-5 sm:p-6 mb-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-semibold text-slate-900 dark:text-slate-50">{title}</h1>
          <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">{description}</p>
        </div>
        {action}
      </div>
    </div>
  );
}

function useCountUp(value: number, duration = 900) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let start = 0;
    let frame = 0;
    const stepTime = 16;
    const totalFrames = Math.max(Math.floor(duration / stepTime), 1);
    const increment = value / totalFrames;

    const run = () => {
      frame += 1;
      start += increment;
      if (frame >= totalFrames) {
        setDisplay(value);
        return;
      }
      setDisplay(start);
      window.requestAnimationFrame(run);
    };

    const id = window.requestAnimationFrame(run);
    return () => window.cancelAnimationFrame(id);
  }, [value, duration]);

  return display;
}

export function StatCard({
  label,
  value,
  suffix,
  icon,
  tone = 'blue',
}: {
  label: string;
  value: number;
  suffix?: string;
  icon: ReactNode;
  tone?: 'blue' | 'teal' | 'amber' | 'rose' | 'violet' | 'emerald';
}) {
  const animated = useCountUp(value);
  const roundedValue = useMemo(() => (Number.isInteger(value) ? Math.round(animated) : Number(animated.toFixed(1))), [animated, value]);

  const tones: Record<NonNullable<typeof tone>, string> = {
    blue: 'from-blue-500/20 to-blue-600/5 text-blue-700 dark:text-blue-300',
    teal: 'from-teal-500/20 to-teal-600/5 text-teal-700 dark:text-teal-300',
    amber: 'from-amber-500/20 to-amber-600/5 text-amber-700 dark:text-amber-300',
    rose: 'from-rose-500/20 to-rose-600/5 text-rose-700 dark:text-rose-300',
    violet: 'from-violet-500/20 to-violet-600/5 text-violet-700 dark:text-violet-300',
    emerald: 'from-emerald-500/20 to-emerald-600/5 text-emerald-700 dark:text-emerald-300',
  };

  return (
    <Card className={cn('overflow-hidden bg-gradient-to-br', tones[tone])}>
      <CardContent className="px-5 py-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{label}</p>
          <span>{icon}</span>
        </div>
        <p className="mt-3 text-2xl font-semibold text-slate-900 dark:text-slate-100">
          {roundedValue}
          {suffix}
        </p>
      </CardContent>
    </Card>
  );
}

export function AdminLoadingState() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Skeleton className="h-24 rounded-xl" />
      <Skeleton className="h-24 rounded-xl" />
      <Skeleton className="h-24 rounded-xl" />
      <Skeleton className="h-24 rounded-xl" />
    </div>
  );
}

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="border border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-10 text-center text-slate-600 dark:text-slate-300">
      <AlertCircle className="w-9 h-9 mx-auto mb-3 text-slate-400" />
      <p>{message}</p>
    </div>
  );
}

export function riskBadgeClass(level: 'Low' | 'Medium' | 'High') {
  if (level === 'Low') return 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300';
  if (level === 'Medium') return 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300';
  return 'bg-rose-100 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300';
}
