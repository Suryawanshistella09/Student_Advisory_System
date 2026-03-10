import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, Save, Users, XCircle } from 'lucide-react';
import { toast } from 'sonner';
import {
  defaultFacultySelection,
  getBulkAttendance,
  getFacultyFilterOptions,
  saveBulkAttendance,
} from './facultyService';
import { attendancePercentage, type AttendanceRow } from './facultyLogic';

export function BulkAttendanceEntry() {
  const defaults = defaultFacultySelection();
  const options = getFacultyFilterOptions();

  const [semester, setSemester] = useState(defaults.semester);
  const [subject, setSubject] = useState(defaults.subject);
  const [section, setSection] = useState(defaults.section);
  const [rows, setRows] = useState<AttendanceRow[]>([]);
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
      const data = await getBulkAttendance({ semester, section, subject });
      setRows(data);
      setLoading(false);
    };
    void load();
  }, [semester, subject, section]);

  const presentCount = useMemo(() => rows.filter((row) => row.present).length, [rows]);
  const attendancePct = useMemo(() => attendancePercentage(rows), [rows]);

  const markAll = (present: boolean) => {
    setRows((prev) => prev.map((row) => ({ ...row, present })));
  };

  const toggle = (id: string) => {
    setRows((prev) => prev.map((row) => (row.id === id ? { ...row, present: !row.present } : row)));
  };

  const saveAll = async () => {
    setSaving(true);
    try {
      await saveBulkAttendance({ semester, section, subject }, rows);
      toast.success('Attendance saved successfully');
    } catch {
      toast.error('Failed to save attendance');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <section className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-emerald-700 via-teal-700 to-cyan-700 text-white shadow-xl">
        <h1 className="text-3xl font-semibold">Bulk Attendance Entry</h1>
        <p className="text-emerald-100 mt-2">Mark attendance for the full class in one realistic faculty workflow.</p>
      </section>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 grid md:grid-cols-3 gap-3">
        <Select label="Semester" value={semester} onChange={(v) => setSemester(Number(v))} options={options.semesters.map((item) => ({ label: `Semester ${item}`, value: item }))} />
        <Select label="Subject" value={subject} onChange={setSubject} options={subjects.map((item) => ({ label: item, value: item }))} />
        <Select label="Section" value={section} onChange={setSection} options={options.sections.map((item) => ({ label: `Section ${item}`, value: item }))} />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button onClick={() => markAll(true)} className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 text-sm"><CheckCircle2 className="w-4 h-4" /> Mark All Present</button>
        <button onClick={() => markAll(false)} className="inline-flex items-center gap-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white px-3 py-2 text-sm"><XCircle className="w-4 h-4" /> Mark All Absent</button>
        <span className="ml-auto text-sm inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 border border-blue-100 dark:border-blue-900">
          <Users className="w-4 h-4" /> Present: {presentCount}/{rows.length} ({attendancePct}%)
        </span>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden">
        <div className="max-h-[65vh] overflow-auto">
          <table className="w-full text-sm">
            <thead className="sticky top-0 z-10 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
              <tr>
                <th className="text-left px-3 py-3">Student ID</th>
                <th className="text-left px-3 py-3">Name</th>
                <th className="text-left px-3 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td className="px-3 py-5 text-slate-500" colSpan={3}>Loading class roster...</td></tr>
              ) : (
                rows.map((row) => (
                  <tr key={row.id} className="border-b border-slate-100 dark:border-slate-800">
                    <td className="px-3 py-2 font-medium">{row.id}</td>
                    <td className="px-3 py-2">{row.name}</td>
                    <td className="px-3 py-2">
                      <div className="inline-flex rounded-lg overflow-hidden border border-slate-300 dark:border-slate-700">
                        <button onClick={() => !row.present && toggle(row.id)} className={`px-3 py-1.5 text-xs ${row.present ? 'bg-emerald-600 text-white' : 'bg-transparent'}`}>Present</button>
                        <button onClick={() => row.present && toggle(row.id)} className={`px-3 py-1.5 text-xs ${!row.present ? 'bg-rose-600 text-white' : 'bg-transparent'}`}>Absent</button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <button onClick={saveAll} disabled={saving || !rows.length} className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 hover:bg-cyan-700 disabled:opacity-50 text-white px-5 py-2.5">
        <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Attendance'}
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
