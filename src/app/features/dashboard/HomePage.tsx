import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { ArrowRight, BarChart3, Sparkles, Target, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

export function HomePage() {
  useEffect(() => {
    const target = sessionStorage.getItem('home_scroll_target');
    if (!target) return;

    if (target === '__top__') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      sessionStorage.removeItem('home_scroll_target');
      return;
    }

    const element = document.getElementById(target);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    sessionStorage.removeItem('home_scroll_target');
  }, []);

  return (
    <div className="space-y-16 py-10">
      <section id="about" className="relative overflow-hidden rounded-3xl border border-slate-200 dark:border-slate-800 bg-gradient-to-br from-sky-50 via-indigo-50 to-blue-100 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 p-8 sm:p-12">
        <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full bg-blue-400/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-indigo-500/20 blur-3xl" />

        <div className="relative grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl font-semibold leading-tight text-slate-900 dark:text-slate-100">
              Smart Student Performance & Learning Advisory System
            </h1>
            <p className="mt-5 text-slate-600 dark:text-slate-300 max-w-2xl leading-7">
              Track marks, attendance, risk signals, and personalized advisory insights in one modern and
              interactive dashboard experience.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/login" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 shadow-lg shadow-blue-600/30">
                Get Started <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/faculty/dashboard" className="inline-flex items-center gap-2 rounded-xl bg-white/80 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 px-5 py-3 text-slate-800 dark:text-slate-100">
                <BarChart3 className="w-4 h-4" /> View Dashboard
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Stat title="Performance Accuracy" value="94%" icon={<Target className="w-4 h-4" />} />
            <Stat title="Early Risk Detection" value="89%" icon={<Zap className="w-4 h-4" />} />
            <Stat title="Faculty Productivity" value="+42%" icon={<BarChart3 className="w-4 h-4" />} />
            <Stat title="Student Engagement" value="+58%" icon={<Sparkles className="w-4 h-4" />} />
          </div>
        </div>
      </section>

      <section id="features" className="grid md:grid-cols-3 gap-5">
        <Feature title="Intelligent Risk Scoring" desc="Attendance, marks, GPA trend, and assignment completion drive dynamic risk assessment." />
        <Feature title="Advisory Engine" desc="Generates subject priority, weekly plans, and intervention alerts with clear actions." />
        <Feature title="Semester Analytics" desc="Compares performance trends with growth indicators and insight summaries." />
      </section>
    </div>
  );
}

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm hover:shadow-lg transition-shadow">
      <h3 className="font-semibold text-lg mb-2">{title}</h3>
      <p className="text-sm text-slate-600 dark:text-slate-300 leading-6">{desc}</p>
    </div>
  );
}

function Stat({ title, value, icon }: { title: string; value: string; icon: ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/60 dark:border-slate-700 bg-white/80 dark:bg-slate-900/80 p-4 backdrop-blur">
      <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-300 grid place-items-center mb-3">{icon}</div>
      <p className="text-sm text-slate-500">{title}</p>
      <p className="text-xl font-semibold mt-1">{value}</p>
    </div>
  );
}

