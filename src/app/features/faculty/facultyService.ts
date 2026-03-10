import { buildStudents, sections, semesters, subjectsBySemester, type FacultyStudent } from './facultyMockData';
import {
  attendancePercentage,
  calculateAverage,
  classAverage,
  failedCount,
  riskLevelByFailureRatio,
  type AttendanceRow,
  type MarksRow,
} from './facultyLogic';
import { format, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns';

export interface FilterSelection {
  semester: number;
  section: string;
  subject: string;
}

export interface AttendanceRecord {
  studentId: string;
  subjectCode: string;
  date: string; // YYYY-MM-DD
  status: 'Present' | 'Absent';
  studentName: string;
  semester: number;
  section: string;
}

interface FacultyStore {
  marksByKey: Record<string, MarksRow[]>;
  attendanceByKey: Record<string, AttendanceRow[]>;
  attendanceCalendarByKey: Record<string, AttendanceRecord[]>;
}

export interface DashboardAnalytics {
  totalStudents: number;
  classAveragePct: number;
  classAttendancePct: number;
  failCount: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  marksImprovementPct: number;
  attendanceChangePct: number;
  gpaDifference: number;
  subjectAverages: { subject: string; average: number }[];
  attendanceDistribution: { label: string; value: number }[];
  trendData: { subject: string; value: number }[];
  highFailureWarning: boolean;
}

const STORAGE_KEY = 'ssplas_faculty_v1';

const delay = async <T>(value: T, timeout = 600): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(value), timeout));

function randomScore(base: number) {
  return Math.max(35, Math.min(100, Math.round(base + (Math.random() * 24 - 12))));
}

function parseSubjectIndex(subject: string, semester: number): number {
  const list = subjectsBySemester[semester] ?? [];
  const index = list.indexOf(subject);
  return index >= 0 ? index : 0;
}

function buildKey(selection: FilterSelection): string {
  return `${selection.semester}|${selection.section}|${selection.subject}`;
}

function safeStore(): FacultyStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { marksByKey: {}, attendanceByKey: {}, attendanceCalendarByKey: {} };
    const parsed = JSON.parse(raw) as FacultyStore;
    return {
      marksByKey: parsed.marksByKey ?? {},
      attendanceByKey: parsed.attendanceByKey ?? {},
      attendanceCalendarByKey: parsed.attendanceCalendarByKey ?? {},
    };
  } catch {
    return { marksByKey: {}, attendanceByKey: {}, attendanceCalendarByKey: {} };
  }
}

function saveStore(store: FacultyStore) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
}

function studentsForSection(section: string): FacultyStudent[] {
  if (!sections.includes(section)) return buildStudents('A');
  return buildStudents(section);
}

function generateMarksForSelection(selection: FilterSelection): MarksRow[] {
  const students = studentsForSection(selection.section);
  const subjectIndex = parseSubjectIndex(selection.subject, selection.semester);

  return students.map((student, idx) => {
    const base = 78 - subjectIndex * 5 + (idx % 7) - selection.semester;
    return {
      id: student.id,
      name: student.name,
      test1: randomScore(base),
      test2: randomScore(base + 2),
      finalExam: randomScore(base - 1),
    };
  });
}

function generateAttendanceForSelection(selection: FilterSelection): AttendanceRow[] {
  const students = studentsForSection(selection.section);
  const subjectIndex = parseSubjectIndex(selection.subject, selection.semester);

  return students.map((student, idx) => {
    const presentChance = 0.87 - subjectIndex * 0.03 + (idx % 11) * 0.002;
    return {
      id: student.id,
      name: student.name,
      present: Math.random() < presentChance,
    };
  });
}

function monthKey(selection: FilterSelection, month = new Date()) {
  return `${selection.semester}|${selection.section}|${selection.subject}|${format(month, 'yyyy-MM')}`;
}

function generateCalendarRecords(selection: FilterSelection, month = new Date()): AttendanceRecord[] {
  const students = studentsForSection(selection.section);
  const subjectIndex = parseSubjectIndex(selection.subject, selection.semester);
  const monthDays = eachDayOfInterval({ start: startOfMonth(month), end: endOfMonth(month) });
  const workingDays = monthDays.filter((day) => {
    const w = day.getDay();
    return w !== 0 && w !== 6;
  });

  const records: AttendanceRecord[] = [];

  students.forEach((student, studentIndex) => {
    workingDays.forEach((day, dayIndex) => {
      const basePresentChance = 0.88 - subjectIndex * 0.03 + (studentIndex % 9) * 0.003;
      const presentChance = Math.max(0.55, Math.min(0.97, basePresentChance - (dayIndex % 6) * 0.01));
      const present = Math.random() < presentChance;
      records.push({
        studentId: student.id,
        studentName: student.name,
        subjectCode: selection.subject,
        date: format(day, 'yyyy-MM-dd'),
        status: present ? 'Present' : 'Absent',
        semester: selection.semester,
        section: selection.section,
      });
    });
  });

  return records;
}

export function getFacultyFilterOptions() {
  return {
    semesters,
    sections,
    subjectsBySemester,
  };
}

export async function getBulkMarks(selection: FilterSelection): Promise<MarksRow[]> {
  const key = buildKey(selection);
  const store = safeStore();
  if (!store.marksByKey[key]) {
    store.marksByKey[key] = generateMarksForSelection(selection);
    saveStore(store);
  }
  return delay(store.marksByKey[key].map((row) => ({ ...row })));
}

export async function saveBulkMarks(selection: FilterSelection, rows: MarksRow[]): Promise<void> {
  const key = buildKey(selection);
  const store = safeStore();
  store.marksByKey[key] = rows.map((row) => ({ ...row }));
  saveStore(store);
  await delay(undefined);
}

export async function getBulkAttendance(selection: FilterSelection): Promise<AttendanceRow[]> {
  const key = buildKey(selection);
  const store = safeStore();
  if (!store.attendanceByKey[key]) {
    store.attendanceByKey[key] = generateAttendanceForSelection(selection);
    saveStore(store);
  }
  return delay(store.attendanceByKey[key].map((row) => ({ ...row })));
}

export async function saveBulkAttendance(selection: FilterSelection, rows: AttendanceRow[]): Promise<void> {
  const key = buildKey(selection);
  const store = safeStore();
  store.attendanceByKey[key] = rows.map((row) => ({ ...row }));
  saveStore(store);
  await delay(undefined);
}

export async function getClassAttendance(selection: FilterSelection, month = new Date()): Promise<AttendanceRecord[]> {
  const key = monthKey(selection, month);
  const store = safeStore();

  if (!store.attendanceCalendarByKey[key]) {
    store.attendanceCalendarByKey[key] = generateCalendarRecords(selection, month);
    saveStore(store);
  }

  return delay(store.attendanceCalendarByKey[key].map((record) => ({ ...record })));
}

export async function getAttendanceByStudent(
  studentId: string,
  selection: Omit<FilterSelection, 'subject'> & { subject?: string },
  month = new Date(),
): Promise<AttendanceRecord[]> {
  const subjects = selection.subject
    ? [selection.subject]
    : (subjectsBySemester[selection.semester] ?? []);

  const allRecords: AttendanceRecord[] = [];

  for (const subject of subjects) {
    const records = await getClassAttendance(
      {
        semester: selection.semester,
        section: selection.section,
        subject,
      },
      month,
    );
    allRecords.push(...records.filter((record) => record.studentId === studentId));
  }

  return delay(allRecords);
}

export async function getAttendanceByDate(selection: FilterSelection, date: string, month = new Date()): Promise<AttendanceRecord[]> {
  const records = await getClassAttendance(selection, month);
  return delay(records.filter((record) => record.date === date));
}

export async function saveAttendanceByDate(
  selection: FilterSelection,
  date: string,
  updates: Array<{ studentId: string; status: 'Present' | 'Absent' }>,
  month = new Date(),
): Promise<void> {
  const key = monthKey(selection, month);
  const store = safeStore();

  if (!store.attendanceCalendarByKey[key]) {
    store.attendanceCalendarByKey[key] = generateCalendarRecords(selection, month);
  }

  const updateMap = new Map(updates.map((update) => [update.studentId, update.status]));
  store.attendanceCalendarByKey[key] = store.attendanceCalendarByKey[key].map((record) => {
    if (record.date === date && updateMap.has(record.studentId)) {
      return { ...record, status: updateMap.get(record.studentId)! };
    }
    return record;
  });

  saveStore(store);
  await delay(undefined);
}

export async function getFacultyDashboard(selection: Omit<FilterSelection, 'subject'> & { defaultSubject?: string }): Promise<DashboardAnalytics> {
  const semesterSubjects = subjectsBySemester[selection.semester] ?? [];
  const subjects = semesterSubjects.length ? semesterSubjects : subjectsBySemester[5];
  const defaultSubject = selection.defaultSubject && subjects.includes(selection.defaultSubject)
    ? selection.defaultSubject
    : subjects[0];

  const subjectAverages: { subject: string; average: number }[] = [];
  let attendanceRowsForDefault: AttendanceRow[] = [];
  let marksRowsForDefault: MarksRow[] = [];

  for (const subject of subjects) {
    const marksRows = await getBulkMarks({ semester: selection.semester, section: selection.section, subject });
    subjectAverages.push({ subject, average: classAverage(marksRows) });

    if (subject === defaultSubject) {
      marksRowsForDefault = marksRows;
      attendanceRowsForDefault = await getBulkAttendance({ semester: selection.semester, section: selection.section, subject });
    }
  }

  const totalStudents = marksRowsForDefault.length || 60;
  const classAveragePct = classAverage(marksRowsForDefault);
  const classAttendancePct = attendancePercentage(attendanceRowsForDefault);
  const failStudents = failedCount(marksRowsForDefault);
  const failRatio = totalStudents ? failStudents / totalStudents : 0;
  const riskLevel = riskLevelByFailureRatio(failRatio);

  const marksImprovementPct = Number((classAveragePct - (classAveragePct - 4.8)).toFixed(1));
  const attendanceChangePct = Number((classAttendancePct - (classAttendancePct - 2.7)).toFixed(1));
  const gpaDifference = Number(((classAveragePct / 25) - ((classAveragePct - 3.5) / 25)).toFixed(2));

  const presentCount = attendanceRowsForDefault.filter((row) => row.present).length;
  const absentCount = totalStudents - presentCount;

  const trendData = subjectAverages.map((item, idx) => ({
    subject: item.subject,
    value: Number((item.average + Math.sin(idx + 1) * 2).toFixed(1)),
  }));

  return delay({
    totalStudents,
    classAveragePct,
    classAttendancePct,
    failCount: failStudents,
    riskLevel,
    marksImprovementPct,
    attendanceChangePct,
    gpaDifference,
    subjectAverages,
    attendanceDistribution: [
      { label: 'Present', value: presentCount },
      { label: 'Absent', value: absentCount },
    ],
    trendData,
    highFailureWarning: failRatio > 0.3,
  });
}

export function defaultFacultySelection() {
  const semester = 5;
  const section = 'A';
  const subject = subjectsBySemester[semester][0];
  return { semester, section, subject };
}
