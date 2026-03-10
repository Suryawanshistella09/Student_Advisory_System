import { useMemo, useState, type FormEvent } from 'react';
import { FileDigit, Save } from 'lucide-react';
import { toast } from 'sonner';
import { saveMarks } from '../../services/mockApi';
import { getGrade } from '../../utils/gradeCalculator';
import { calculateAverage, validateMarksInput } from './marksLogic';
import type { MarkRecord } from '../../types';

const initialState = {
  studentId: 'STU001',
  subjectCode: 'CS501',
  subjectName: 'Data Structures',
  test1: 0,
  test2: 0,
  finalExam: 0,
  assignmentsIncompletePct: 0,
  semester: 5,
};

export function MarksEntryPage() {
  const [form, setForm] = useState<MarkRecord>(initialState);
  const [saving, setSaving] = useState(false);

  const average = useMemo(() => calculateAverage(form), [form]);
  const grade = getGrade(average);

  const updateNumber = (field: keyof MarkRecord, value: string) => {
    const parsed = Number(value);
    setForm((prev) => ({ ...prev, [field]: Number.isFinite(parsed) ? parsed : 0 }));
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const error = validateMarksInput(form);
    if (error) {
      toast.error(error);
      return;
    }

    try {
      setSaving(true);
      await saveMarks(form);
      toast.success('Marks saved successfully');
    } catch {
      toast.error('Failed to save marks');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <section className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-fuchsia-600 via-violet-600 to-blue-600 text-white shadow-xl">
        <h1 className="text-3xl font-semibold flex items-center gap-2"><FileDigit className="w-7 h-7" /> Marks Entry</h1>
        <p className="text-violet-100 mt-2">Enter and manage student examination marks and assessment scores.</p>
      </section>

      <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
        <div className="grid md:grid-cols-3 gap-3">
          <Field label="Student ID" value={form.studentId} onChange={(v) => setForm((p) => ({ ...p, studentId: v }))} />
          <Field label="Subject Code" value={form.subjectCode} onChange={(v) => setForm((p) => ({ ...p, subjectCode: v }))} />
          <Field label="Subject Name" value={form.subjectName} onChange={(v) => setForm((p) => ({ ...p, subjectName: v }))} />
          <NumberField label="Test 1" value={form.test1} onChange={(v) => updateNumber('test1', v)} />
          <NumberField label="Test 2" value={form.test2} onChange={(v) => updateNumber('test2', v)} />
          <NumberField label="Final Exam" value={form.finalExam} onChange={(v) => updateNumber('finalExam', v)} />
          <NumberField label="Incomplete Assignments %" value={form.assignmentsIncompletePct} onChange={(v) => updateNumber('assignmentsIncompletePct', v)} />
          <NumberField label="Semester" value={form.semester} onChange={(v) => updateNumber('semester', v)} />
        </div>

        <div className="rounded-xl bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-900 p-4 text-sm">
          <p>Real-time Average: <span className="font-semibold text-blue-700 dark:text-blue-300">{average}%</span></p>
          <p>Real-time Grade: <span className="font-semibold text-blue-700 dark:text-blue-300">{grade}</span></p>
        </div>

        <button className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 disabled:opacity-50" disabled={saving}>
          <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Marks'}
        </button>
      </form>
    </div>
  );
}

function Field({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="text-sm">
      <span className="text-slate-600 dark:text-slate-300">{label}</span>
      <input className="w-full mt-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2.5" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function NumberField({ label, value, onChange }: { label: string; value: number; onChange: (value: string) => void }) {
  return (
    <label className="text-sm">
      <span className="text-slate-600 dark:text-slate-300">{label}</span>
      <input type="number" className="w-full mt-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-transparent px-3 py-2.5" value={value} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}
