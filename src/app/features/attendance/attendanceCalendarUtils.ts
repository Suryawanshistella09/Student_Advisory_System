import { parseISO, format } from 'date-fns';
import type { AttendanceRecord } from '../faculty/facultyService';

export interface StudentSummary {
  total: number;
  present: number;
  absent: number;
  percentage: number;
  streak: number;
}

export function toCsv(records: AttendanceRecord[]): string {
  const header = 'studentId,studentName,subjectCode,date,status';
  const body = records.map((record) =>
    [record.studentId, record.studentName, record.subjectCode, record.date, record.status]
      .map((value) => `"${String(value).replace(/"/g, '""')}"`)
      .join(','),
  );
  return [header, ...body].join('\n');
}

export function downloadCsv(filename: string, csv: string) {
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function summarizeStudentAttendance(records: AttendanceRecord[]): StudentSummary {
  const total = records.length;
  const present = records.filter((record) => record.status === 'Present').length;
  const absent = total - present;
  const percentage = total ? Number(((present / total) * 100).toFixed(1)) : 0;

  const uniqueDays = Array.from(new Set(records.map((record) => record.date))).sort();
  let streak = 0;

  for (let i = uniqueDays.length - 1; i >= 0; i -= 1) {
    const day = uniqueDays[i];
    const dayRecords = records.filter((record) => record.date === day);
    const allPresent = dayRecords.every((record) => record.status === 'Present');
    if (!allPresent) break;
    streak += 1;
  }

  return { total, present, absent, percentage, streak };
}

export function dayLabel(date: Date) {
  return format(date, 'yyyy-MM-dd');
}

export function parseDay(day: string) {
  return parseISO(day);
}
