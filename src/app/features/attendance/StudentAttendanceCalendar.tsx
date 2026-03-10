import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Calendar, dateFnsLocalizer, type Event, type View } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay, parseISO } from 'date-fns';
import { enUS } from 'date-fns/locale';
import { Download, Flame, UserCheck, UserX, CalendarDays } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { getAttendanceByStudent, type AttendanceRecord } from '../faculty/facultyService';
import { dayLabel, downloadCsv, summarizeStudentAttendance, toCsv } from './attendanceCalendarUtils';
import { LoadingSkeleton } from '../../components/LoadingSkeleton';

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales: { 'en-US': enUS },
});

interface AttendanceEvent extends Event {
  resource: AttendanceRecord;
}

export function StudentAttendanceCalendar() {
  const { user } = useAuth();
  const studentId = user?.studentId ?? 'STU001';
  const [view, setView] = useState<View>('month');
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      const data = await getAttendanceByStudent(studentId, { semester: 5, section: 'A' });
      setRecords(data);
      setLoading(false);
    };
    void load();
  }, [studentId]);

  const summary = useMemo(() => summarizeStudentAttendance(records), [records]);

  const events = useMemo<AttendanceEvent[]>(() => {
    return records.map((record, index) => ({
      id: `${record.date}-${record.subjectCode}-${index}`,
      title: `${record.subjectCode} - ${record.status}`,
      start: parseISO(record.date),
      end: parseISO(record.date),
      allDay: true,
      resource: record,
    }));
  }, [records]);

  const selectedDetails = useMemo(() => {
    if (!selectedDay) return [];
    return records.filter((record) => record.date === selectedDay);
  }, [selectedDay, records]);

  const exportReport = () => {
    downloadCsv(`student-attendance-${studentId}.csv`, toCsv(records));
  };

  if (loading) return <LoadingSkeleton />;

  return (
    <div className="space-y-5">
      <section className="rounded-3xl p-6 sm:p-8 bg-gradient-to-r from-cyan-700 via-blue-700 to-indigo-700 text-white shadow-xl">
        <h1 className="text-3xl font-semibold">My Attendance Calendar</h1>
        <p className="text-blue-100 mt-2">Visual monthly attendance tracking with status details and streak insights.</p>
      </section>

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <Metric label="Total Classes" value={String(summary.total)} icon={<CalendarDays className="w-4 h-4" />} />
        <Metric label="Present" value={String(summary.present)} icon={<UserCheck className="w-4 h-4" />} tone="good" />
        <Metric label="Absent" value={String(summary.absent)} icon={<UserX className="w-4 h-4" />} tone="bad" />
        <Metric label="Attendance %" value={`${summary.percentage}%`} icon={<CalendarDays className="w-4 h-4" />} />
        <Metric label="Present Streak" value={`${summary.streak} days`} icon={<Flame className="w-4 h-4" />} tone="good" />
      </div>

      <div className="flex flex-wrap items-center gap-2 justify-between">
        <div className="inline-flex rounded-lg overflow-hidden border border-slate-300 dark:border-slate-700">
          <button onClick={() => setView('month')} className={`px-3 py-1.5 text-sm ${view === 'month' ? 'bg-blue-600 text-white' : ''}`}>Month</button>
          <button onClick={() => setView('week')} className={`px-3 py-1.5 text-sm ${view === 'week' ? 'bg-blue-600 text-white' : ''}`}>Week</button>
        </div>
        <button onClick={exportReport} className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-2 text-sm">
          <Download className="w-4 h-4" /> Export Attendance Report
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 transition-all">
        <Calendar
          localizer={localizer}
          events={events}
          startAccessor="start"
          endAccessor="end"
          style={{ height: 680 }}
          view={view}
          onView={(nextView) => setView(nextView)}
          popup
          components={{
            event: ({ event }) => {
              const record = (event as AttendanceEvent).resource;
              const color = record.status === 'Present' ? 'bg-emerald-500' : 'bg-rose-500';
              return (
                <div className="flex items-center gap-1" title={`${record.subjectCode} - ${record.status}`}>
                  <span className={`w-2 h-2 rounded-full ${color}`} />
                  <span className="text-xs truncate">{record.subjectCode}</span>
                </div>
              );
            },
          }}
          eventPropGetter={(event) => {
            const record = (event as AttendanceEvent).resource;
            return {
              className: record.status === 'Present' ? 'rbc-event-present' : 'rbc-event-absent',
            };
          }}
          dayPropGetter={(date) => {
            const today = dayLabel(new Date());
            return dayLabel(date) === today ? { className: 'rbc-day-today-custom' } : {};
          }}
          onSelectSlot={(slot) => setSelectedDay(dayLabel(slot.start))}
          onSelectEvent={(event) => setSelectedDay(dayLabel((event as AttendanceEvent).start as Date))}
          selectable
        />
      </div>

      {selectedDay && (
        <div className="fixed inset-0 bg-slate-900/50 z-50 grid place-items-center p-4" onClick={() => setSelectedDay(null)}>
          <div className="w-full max-w-xl rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold mb-3">Attendance Details - {selectedDay}</h3>
            <div className="max-h-72 overflow-auto space-y-2">
              {selectedDetails.length === 0 && <p className="text-sm text-slate-500">No records for this day.</p>}
              {selectedDetails.map((record, idx) => (
                <div key={`${record.subjectCode}-${idx}`} className="flex items-center justify-between rounded-lg border border-slate-200 dark:border-slate-700 p-2 text-sm">
                  <span>{record.subjectCode}</span>
                  <span className={`px-2 py-1 rounded-full text-xs ${record.status === 'Present' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300' : 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300'}`}>{record.status}</span>
                </div>
              ))}
            </div>
            <button onClick={() => setSelectedDay(null)} className="mt-4 rounded-lg bg-slate-800 hover:bg-slate-700 text-white px-3 py-2 text-sm">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

function Metric({
  label,
  value,
  icon,
  tone,
}: {
  label: string;
  value: string;
  icon: ReactNode;
  tone?: 'good' | 'bad';
}) {
  const toneClass = tone === 'good' ? 'text-emerald-600' : tone === 'bad' ? 'text-rose-600' : 'text-blue-600';
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
      <div className={`w-8 h-8 rounded-lg bg-slate-100 dark:bg-slate-800 grid place-items-center mb-2 ${toneClass}`}>{icon}</div>
      <p className="text-sm text-slate-500">{label}</p>
      <p className="text-2xl font-semibold mt-1">{value}</p>
    </div>
  );
}

