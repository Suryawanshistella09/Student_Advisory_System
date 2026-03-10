import { getGrade } from '../../utils/gradeCalculator';

export interface MarksRow {
  id: string;
  name: string;
  test1: number;
  test2: number;
  finalExam: number;
}

export interface AttendanceRow {
  id: string;
  name: string;
  present: boolean;
}

export function clampScore(value: number): number {
  if (Number.isNaN(value)) return 0;
  if (value < 0) return 0;
  if (value > 100) return 100;
  return value;
}

export function calculateAverage(row: MarksRow): number {
  return Number(((row.test1 + row.test2 + row.finalExam) / 3).toFixed(1));
}

export function calculateGrade(row: MarksRow): string {
  return getGrade(calculateAverage(row));
}

export function isInvalidScore(value: number): boolean {
  return Number.isNaN(value) || value < 0 || value > 100;
}

export function hasInvalidMarks(rows: MarksRow[]): boolean {
  return rows.some((row) => isInvalidScore(row.test1) || isInvalidScore(row.test2) || isInvalidScore(row.finalExam));
}

export function failedCount(rows: MarksRow[]): number {
  return rows.filter((row) => calculateAverage(row) < 60).length;
}

export function attendancePercentage(rows: AttendanceRow[]): number {
  if (!rows.length) return 0;
  const present = rows.filter((row) => row.present).length;
  return Number(((present / rows.length) * 100).toFixed(1));
}

export function classAverage(rows: MarksRow[]): number {
  if (!rows.length) return 0;
  const total = rows.reduce((sum, row) => sum + calculateAverage(row), 0);
  return Number((total / rows.length).toFixed(1));
}

export function riskLevelByFailureRatio(failRatio: number): 'Low' | 'Medium' | 'High' {
  if (failRatio > 0.3) return 'High';
  if (failRatio > 0.15) return 'Medium';
  return 'Low';
}
