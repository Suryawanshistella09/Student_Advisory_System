import { useEffect, useMemo, useState } from 'react';
import { AlertTriangle, Save, Users } from 'lucide-react';
import { toast } from 'sonner';
import {
  defaultFacultySelection,
  getBulkMarks,
  getFacultyFilterOptions,
  saveBulkMarks,
} from './facultyService';
import {
  calculateAverage,
  calculateGrade,
  clampScore,
  hasInvalidMarks,
  type MarksRow,
} from './facultyLogic';

export function BulkMarksEntry() {
  const defaults = defaultFacultySelection();
  const options = getFacultyFilterOptions();

  const [semester, setSemester] = useState(defaults.semester);
  const [subject, setSubject] = useState(defaults.subject);
  const [section, setSection] = useState(defaults.section);
  const [rows, setRows] = useState<MarksRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const subjects = options.subjectsBySemester[semester] ?? [];

  useEffect(() => {
    if (!subjects.includes(subject)) {
      setSubject(subjects[0] ?? '');
    }
  }, [semester, subject, subjects]);

  useEffect(() => {
    const load = async () => {
      if (!semester || !subject || !section) return;
      setLoading(true);
      const data = await getBulkMarks({ semester, subject, section });
      setRows(data);
      setLoading(false);
    };
    void load();
  }, [semester, subject, section]);

  const invalid = useMemo(() => hasInvalidMarks(rows), [rows]);
  const failedCount = useMemo(() => rows.filter((row) => calculateAverage(row) < 60).length, [rows]);

  const updateScore = (id: string, field: 'test1' | 'test2' | 'finalExam', value: string) => {
    const parsed = Number(value);
    setRows((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, [field]: Number.isNaN(parsed) ? (value === '' ? Number.NaN : 0) : clampScore(parsed) } : row,
      ),
    );
  };

  const saveAll = async () => {
    if (invalid) {
      toast.error('Please fix invalid score values before saving.');
      return;
    }

    setSaving(true);
    try {
      await saveBulkMarks({ semester, subject, section }, rows);
      toast.success('All marks saved successfully');
    } catch {
      toast.error('Failed to save marks');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <section className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-fuchsia-700 via-violet-700 to-indigo-700 text-white shadow-xl">
        <h1 className="text-3xl font-semibold">Bulk Class Marks Entry</h1>
        <p className="text-violet-100 mt-2">Step-based faculty workflow for 60 students with real-time grading.</p>
      </section>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 grid md:grid-cols-3 gap-3">
        <Select label="Semester" value={semester} onChange={(v) => setSemester(Number(v))} options={options.semesters.map((item) => ({ label: `Semester ${item}`, value: item }))} />
        <Select label="Subject" value={subject} onChange={setSubject} options={subjects.map((item) => ({ label: item, value: item }))} />
        <Select label="Section" value={section} onChange={setSection} options={options.sections.map((item) => ({ label: `Section ${item}`, value: item }))} />
      </div>

      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border border-blue-100 dark:border-blue-900">
          <Users className="w-4 h-4" /> {rows.length} students loaded
        </span>
        <span className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border ${failedCount > 0 ? 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-900/30 dark:text-rose-300 dark:border-rose-900' : 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-900'}`}>
          <AlertTriangle className="w-4 h-4" /> Failed students: {failedCount}
        </span>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <div className="max-h-[65vh] overflow-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 z-10 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
              <tr>
                <th className="text-left px-3 py-3">Student ID</th>
                <th className="text-left px-3 py-3">Name</th>
                <th className="text-left px-3 py-3">Test 1</th>
                <th className="text-left px-3 py-3">Test 2</th>
                <th className="text-left px-3 py-3">Final Exam</th>
                <th className="text-left px-3 py-3">Average</th>
                <th className="text-left px-3 py-3">Grade</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td className="px-3 py-5 text-slate-500" colSpan={7}>Loading class roster...</td></tr>
              ) : (
                rows.map((row) => {
                  const avg = calculateAverage(row);
                  const grade = calculateGrade(row);
                  const failed = avg < 60;
                  const invalidRow = [row.test1, row.test2, row.finalExam].some((v) => Number.isNaN(v) || v < 0 || v > 100);

                  return (
                    <tr key={row.id} className={`border-b border-slate-100 dark:border-slate-800 transition-colors ${failed ? 'bg-rose-50/70 dark:bg-rose-900/15' : ''}`}>
                      <td className="px-3 py-2 font-medium">{row.id}</td>
                      <td className="px-3 py-2">{row.name}</td>
                      <td className="px-3 py-2"><ScoreInput value={row.test1} invalid={invalidRow} onChange={(v) => updateScore(row.id, 'test1', v)} /></td>
                      <td className="px-3 py-2"><ScoreInput value={row.test2} invalid={invalidRow} onChange={(v) => updateScore(row.id, 'test2', v)} /></td>
                      <td className="px-3 py-2"><ScoreInput value={row.finalExam} invalid={invalidRow} onChange={(v) => updateScore(row.id, 'finalExam', v)} /></td>
                      <td className="px-3 py-2 font-semibold">{Number.isNaN(avg) ? '-' : avg}</td>
                      <td className="px-3 py-2"><span className={`px-2 py-1 rounded-full text-xs ${failed ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300' : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300'}`}>{grade}</span></td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      <button
        onClick={saveAll}
        disabled={saving || invalid || !rows.length}
        className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white px-5 py-2.5"
      >
        <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save All Marks'}
      </button>
    </div>
  );
}

function Select({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  options: Array<{ label: string; value: string | number }>;
}) {
  return (
    <label className="text-sm">
      <span className="text-slate-600 dark:text-slate-300">{label}</span>
      <select className="w-full mt-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2.5" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((option) => (
          <option key={String(option.value)} value={option.value}>{option.label}</option>
        ))}
      </select>
    </label>
  );
}

function ScoreInput({ value, onChange, invalid }: { value: number; onChange: (value: string) => void; invalid: boolean }) {
  return (
    <input
      type="number"
      min={0}
      max={100}
      value={Number.isNaN(value) ? '' : value}
      onChange={(e) => onChange(e.target.value)}
      className={`w-24 rounded-lg border px-2 py-1.5 bg-transparent ${invalid ? 'border-rose-400 focus:border-rose-500' : 'border-slate-300 dark:border-slate-700 focus:border-indigo-500'} outline-none`}
    />
  );
}
