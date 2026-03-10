import { useState, type FormEvent } from 'react';
import { CalendarCheck2, Save } from 'lucide-react';
import { toast } from 'sonner';
import { saveAttendance } from '../../services/mockApi';
import type { AttendanceRecord } from '../../types';
import { validateAttendanceInput } from './attendanceLogic';

const initialState: AttendanceRecord = {
  studentId: 'STU001',
  subjectCode: 'CS501',
  subjectName: 'Data Structures',
  present: 0,
  total: 0,
  semester: 5,
};

export function AttendanceEntryPage() {
  const [form, setForm] = useState<AttendanceRecord>(initialState);
  const [saving, setSaving] = useState(false);

  const onSave = async (e: FormEvent) => {
    e.preventDefault();
    const error = validateAttendanceInput(form);
    if (error) {
      toast.error(error);
      return;
    }

    try {
      setSaving(true);
      await saveAttendance(form);
      toast.success('Attendance saved successfully');
    } catch {
      toast.error('Failed to save attendance');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <section className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 text-white shadow-xl">
        <h1 className="text-3xl font-semibold flex items-center gap-2"><CalendarCheck2 className="w-7 h-7" /> Attendance Entry</h1>
        <p className="text-emerald-100 mt-2">Track and manage daily attendance with clean, validated input.</p>
      </section>

      <form onSubmit={onSave} className="space-y-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 shadow-sm">
        <div className="grid md:grid-cols-3 gap-3">
          <Field label="Student ID" value={form.studentId} onChange={(v) => setForm((p) => ({ ...p, studentId: v }))} />
          <Field label="Subject Code" value={form.subjectCode} onChange={(v) => setForm((p) => ({ ...p, subjectCode: v }))} />
          <Field label="Subject Name" value={form.subjectName} onChange={(v) => setForm((p) => ({ ...p, subjectName: v }))} />
          <NumberField label="Present" value={form.present} onChange={(v) => setForm((p) => ({ ...p, present: Number(v) || 0 }))} />
          <NumberField label="Total" value={form.total} onChange={(v) => setForm((p) => ({ ...p, total: Number(v) || 0 }))} />
          <NumberField label="Semester" value={form.semester} onChange={(v) => setForm((p) => ({ ...p, semester: Number(v) || 0 }))} />
        </div>

        <button className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 disabled:opacity-50" disabled={saving}>
          <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Attendance'}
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
