import { useEffect, useMemo, useState } from 'react';
import { Calendar, dateFnsLocalizer, type Event, type View } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay, parseISO } from 'date-fns';
import { enUS } from 'date-fns/locale';
import { Download, Save } from 'lucide-react';
import { toast } from 'sonner';
import {
  defaultFacultySelection,
  getAttendanceByDate,
  getClassAttendance,
  getFacultyFilterOptions,
  saveAttendanceByDate,
  type AttendanceRecord,
} from './facultyService';
import { dayLabel, downloadCsv, toCsv } from '../attendance/attendanceCalendarUtils';
import { LoadingSkeleton } from '../../components/LoadingSkeleton';

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales: { 'en-US': enUS },
});

interface ClassEvent extends Event {
  resource: {
    date: string;
    present: number;
    absent: number;
    absentRatio: number;
  };
}

export function FacultyAttendanceCalendar() {
  const defaults = defaultFacultySelection();
  const options = getFacultyFilterOptions();
  const allSubjectValue = '__ALL_SUBJECTS__';

  const [semester, setSemester] = useState(defaults.semester);
  const [section, setSection] = useState(defaults.section);
  const [subject, setSubject] = useState(defaults.subject);
  const [view, setView] = useState<View>('month');
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedRows, setSelectedRows] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const subjects = options.subjectsBySemester[semester] ?? [];
  const isAllSubjects = subject === allSubjectValue;

  const loadCalendarRecords = async () => {
    if (!subject) return;
    setLoading(true);
    const data = isAllSubjects
      ? (
          await Promise.all(
            subjects.map((subj) => getClassAttendance({ semester, section, subject: subj })),
          )
        ).flat()
      : await getClassAttendance({ semester, section, subject });
    setRecords(data);
    setLoading(false);
  };

  useEffect(() => {
    if (subject !== allSubjectValue && !subjects.includes(subject)) {
      setSubject(subjects[0] ?? allSubjectValue);
    }
  }, [semester, subject, subjects, allSubjectValue]);

  useEffect(() => {
    void loadCalendarRecords();
  }, [semester, section, subject]);

  const dailyMap = useMemo(() => {
    const map = new Map<string, { present: number; absent: number }>();

    records.forEach((record) => {
      const current = map.get(record.date) ?? { present: 0, absent: 0 };
      if (record.status === 'Present') current.present += 1;
      else current.absent += 1;
      map.set(record.date, current);
    });

    return map;
  }, [records]);

  const events = useMemo<ClassEvent[]>(() => {
    return Array.from(dailyMap.entries()).map(([date, values]) => {
      const total = values.present + values.absent;
      const absentRatio = total ? values.absent / total : 0;
      return {
        id: date,
        title: `P: ${values.present} | A: ${values.absent}`,
        start: parseISO(date),
        end: parseISO(date),
        allDay: true,
        resource: { date, present: values.present, absent: values.absent, absentRatio },
      };
    });
  }, [dailyMap]);

  const summary = useMemo(() => {
    const values = Array.from(dailyMap.entries()).map(([date, counts]) => {
      const total = counts.present + counts.absent;
      const percentage = total ? (counts.present / total) * 100 : 0;
      return { date, ...counts, percentage };
    });

    const monthlyAttendancePct = values.length
      ? Number((values.reduce((sum, item) => sum + item.percentage, 0) / values.length).toFixed(1))
      : 0;

    const sorted = [...values].sort((a, b) => a.percentage - b.percentage);
    const worst = sorted[0];
    const best = sorted[sorted.length - 1];

    return {
      monthlyAttendancePct,
      worstDay: worst ? `${worst.date} (${worst.percentage.toFixed(1)}%)` : '-',
      bestDay: best ? `${best.date} (${best.percentage.toFixed(1)}%)` : '-',
    };
  }, [dailyMap]);

  const openDateModal = async (date: string) => {
    const rows = isAllSubjects
      ? (
          await Promise.all(
            subjects.map((subj) => getAttendanceByDate({ semester, section, subject: subj }, date)),
          )
        ).flat()
      : await getAttendanceByDate({ semester, section, subject }, date);
    setSelectedRows(rows);
    setSelectedDate(date);
  };

  const updateRowStatus = (studentId: string, subjectCode: string, status: 'Present' | 'Absent') => {
    setSelectedRows((prev) =>
      prev.map((row) =>
        row.studentId === studentId && row.subjectCode === subjectCode ? { ...row, status } : row,
      ),
    );
  };

  const saveDateRows = async () => {
    if (!selectedDate) return;
    setSaving(true);
    try {
      if (isAllSubjects) {
        const grouped = new Map<string, Array<{ studentId: string; status: 'Present' | 'Absent' }>>();
        selectedRows.forEach((row) => {
          const current = grouped.get(row.subjectCode) ?? [];
          current.push({ studentId: row.studentId, status: row.status });
          grouped.set(row.subjectCode, current);
        });

        await Promise.all(
          Array.from(grouped.entries()).map(([subj, updates]) =>
            saveAttendanceByDate({ semester, section, subject: subj }, selectedDate, updates),
          ),
        );
      } else {
        await saveAttendanceByDate(
          { semester, section, subject },
          selectedDate,
          selectedRows.map((row) => ({ studentId: row.studentId, status: row.status })),
        );
      }

      await loadCalendarRecords();
      toast.success('Attendance updated');
      setSelectedDate(null);
      setSelectedRows([]);
    } catch {
      toast.error('Unable to save attendance update');
    } finally {
      setSaving(false);
    }
  };

  const exportReport = () => {
    downloadCsv(`class-attendance-sem${semester}-${section}-${subject}.csv`, toCsv(records));
  };

  if (loading) return <LoadingSkeleton />;

  return (
    <div className="space-y-5">
      <section className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-emerald-700 via-teal-700 to-cyan-700 text-white shadow-xl">
        <h1 className="text-3xl font-semibold">Faculty Attendance Calendar</h1>
        <p className="text-emerald-100 mt-2">Class-wide monthly attendance heat and date-level editing.</p>
      </section>

      <div className="sticky top-16 z-20 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 p-4 grid md:grid-cols-3 gap-3 backdrop-blur">
        <Select label="Semester" value={semester} onChange={(v) => setSemester(Number(v))} options={options.semesters.map((item) => ({ label: `Semester ${item}`, value: item }))} />
        <Select label="Section" value={section} onChange={setSection} options={options.sections.map((item) => ({ label: `Section ${item}`, value: item }))} />
        <Select
          label="Subject"
          value={subject}
          onChange={setSubject}
          options={[
            { label: 'All Subjects', value: allSubjectValue },
            ...subjects.map((item) => ({ label: item, value: item })),
          ]}
        />
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Metric label="Class Monthly Attendance" value={`${summary.monthlyAttendancePct}%`} />
        <Metric label="Worst Day" value={summary.worstDay} tone="bad" />
        <Metric label="Best Day" value={summary.bestDay} tone="good" />
      </div>

      <div className="flex flex-wrap items-center gap-2 justify-between">
        <div className="inline-flex rounded-lg overflow-hidden border border-slate-300 dark:border-slate-700">
          <button onClick={() => setView('month')} className={`px-3 py-1.5 text-sm ${view === 'month' ? 'bg-emerald-600 text-white' : ''}`}>Month</button>
          <button onClick={() => setView('week')} className={`px-3 py-1.5 text-sm ${view === 'week' ? 'bg-emerald-600 text-white' : ''}`}>Week</button>
        </div>
        <button onClick={exportReport} className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 text-sm">
          <Download className="w-4 h-4" /> Export Attendance Report
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 transition-all">
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: 700 }}
          view={view}
          onView={(nextView) => setView(nextView)}
          popup
          components={{
            event: ({ event }) => {
              const e = event as ClassEvent;
              return <span className="text-xs font-medium">P:{e.resource.present} A:{e.resource.absent}</span>;
            },
          }}
          eventPropGetter={(event) => {
            const e = event as ClassEvent;
            const highAbsent = e.resource.absentRatio > 0.3;
            return {
              className: highAbsent ? 'rbc-event-risk' : 'rbc-event-healthy',
            };
          }}
          dayPropGetter={(date) => {
            const today = dayLabel(new Date());
            return dayLabel(date) === today ? { className: 'rbc-day-today-custom' } : {};
          }}
          onSelectEvent={(event) => openDateModal(dayLabel((event as ClassEvent).start as Date))}
          onSelectSlot={(slot) => openDateModal(dayLabel(slot.start))}
          selectable
        />
      </div>

      {selectedDate && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 grid place-items-center p-4" onClick={() => setSelectedDate(null)}>
          <div className="w-full max-w-3xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold">Edit Attendance - {selectedDate}</h3>
            <div className="mt-2 mb-3 flex flex-wrap gap-2 text-xs">
              <span className="px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                Subject: {isAllSubjects ? 'All Subjects' : subject}
              </span>
              {isAllSubjects && (
                <span className="px-2 py-1 rounded-full bg-fuchsia-100 text-fuchsia-700 dark:bg-fuchsia-900/30 dark:text-fuchsia-300">
                  Viewing combined subjects
                </span>
              )}
              <span className="px-2 py-1 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300">
                Selected: {isAllSubjects ? 'All Subjects' : subject}
              </span>
              <span className="px-2 py-1 rounded-full bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">
                Section: {section}
              </span>
              <span className="px-2 py-1 rounded-full bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-300">
                Semester: {semester}
              </span>
            </div>
            <div className="max-h-[60vh] overflow-auto border border-slate-200 dark:border-slate-700 rounded-lg">
              <table className="w-full text-sm">
                <thead className="sticky top-0 bg-slate-100 dark:bg-slate-800">
                  <tr>
                    <th className="text-left px-3 py-2">Student ID</th>
                    <th className="text-left px-3 py-2">Name</th>
                    <th className="text-left px-3 py-2">Subject</th>
                    <th className="text-left px-3 py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedRows.map((row) => (
                    <tr key={`${row.studentId}-${row.subjectCode}`} className="border-b border-slate-100 dark:border-slate-800">
                      <td className="px-3 py-2">{row.studentId}</td>
                      <td className="px-3 py-2">{row.studentName}</td>
                      <td className="px-3 py-2">{row.subjectCode}</td>
                      <td className="px-3 py-2">
                        <div className="inline-flex rounded-lg overflow-hidden border border-slate-300 dark:border-slate-700">
                          <button onClick={() => updateRowStatus(row.studentId, row.subjectCode, 'Present')} className={`px-3 py-1.5 text-xs ${row.status === 'Present' ? 'bg-emerald-600 text-white' : ''}`}>Present</button>
                          <button onClick={() => updateRowStatus(row.studentId, row.subjectCode, 'Absent')} className={`px-3 py-1.5 text-xs ${row.status === 'Absent' ? 'bg-rose-600 text-white' : ''}`}>Absent</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex items-center gap-2">
              <button onClick={saveDateRows} disabled={saving} className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 text-sm disabled:opacity-60">
                <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Changes'}
              </button>
              <button onClick={() => setSelectedDate(null)} className="rounded-lg bg-slate-800 hover:bg-slate-700 text-white px-3 py-2 text-sm">Close</button>
            </div>
          </div>
        </div>
      )}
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

function Metric({ label, value, tone }: { label: string; value: string; tone?: 'good' | 'bad' }) {
  const toneClass = tone === 'good' ? 'text-emerald-600' : tone === 'bad' ? 'text-rose-600' : 'text-blue-600';
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
      <p className="text-sm text-slate-500">{label}</p>
      <p className={`text-lg font-semibold mt-1 ${toneClass}`}>{value}</p>
    </div>
  );
}
