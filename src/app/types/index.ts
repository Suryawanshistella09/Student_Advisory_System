export type Role = 'student' | 'faculty' | 'admin';

export interface AuthUser {
  id: string;
  name: string;
  role: Role;
  identifier: string;
  email?: string;
  studentId?: string;
  section?: string;
  semester?: number;
}

export interface LoginRequest {
  identifier: string;
  password: string;
  role: Role;
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}

export interface Subject {
  code: string;
  name: string;
  credits: number;
}

export interface StudentProfile {
  studentId: string;
  name: string;
  branch: string;
  section: string;
  semester: number;
  gpaHistory: number[];
}

export interface MarkRecord {
  studentId: string;
  subjectCode: string;
  subjectName: string;
  test1: number;
  test2: number;
  finalExam: number;
  assignmentsIncompletePct: number;
  semester: number;
}

export interface AttendanceRecord {
  studentId: string;
  subjectCode: string;
  subjectName: string;
  present: number;
  total: number;
  semester: number;
}

export interface RiskResult {
  score: number;
  level: 'Low' | 'Medium' | 'High';
  reasons: string[];
}

export interface AdvisoryResult {
  prioritizedSubjects: { subject: string; score: number }[];
  recommendedWeeklyHours: { subject: string; hours: number }[];
  recommendations: string[];
  interventionAlerts: string[];
}

export interface DashboardStats {
  avgMarksPct: number;
  attendancePct: number;
  currentGpa: number;
  previousGpa: number;
  totalStudents: number;
  risk: RiskResult;
}

export interface SemesterComparison {
  marksImprovementPct: number;
  attendanceChangePct: number;
  gpaDifference: number;
  subjectGrowth: { subject: string; changePct: number }[];
  insight: string;
}
