import type {
  AttendanceRecord,
  DashboardStats,
  LoginRequest,
  LoginResponse,
  MarkRecord,
  Role,
  SemesterComparison,
  StudentProfile,
  Subject,
} from '../types';
import { calculateRisk } from '../utils/riskCalculator';

interface SeedUser {
  id: string;
  name: string;
  role: Role;
  identifier: string;
  email: string;
  studentId?: string;
  section?: string;
  semester?: number;
  password: string;
}

interface StorageShape {
  users: SeedUser[];
  profiles: StudentProfile[];
  subjects: Subject[];
  marks: MarkRecord[];
  attendance: AttendanceRecord[];
}

const STORAGE_KEY = 'ssplas_v1';
const SESSION_KEY = 'ssplas_session';

export interface RegisterStudentPayload {
  id: string;
  name: string;
  email: string;
  password: string;
  section: string;
  semester: number;
}

export interface UpdateProfilePayload {
  name: string;
  email: string;
}

export interface ForgotPasswordPayload {
  identifier: string;
  role: Role;
  newPassword: string;
}

const seedData: StorageShape = {
  users: [
    {
      id: 'ADM001',
      name: 'Dr. Ananya Iyer',
      role: 'admin',
      identifier: 'admin@ssplas.edu',
      email: 'admin@ssplas.edu',
      password: 'admin123',
    },
    {
      id: 'FAC001',
      name: 'Dr. Kavitha Rao',
      role: 'faculty',
      identifier: 'faculty@ssplas.edu',
      email: 'faculty@ssplas.edu',
      password: 'faculty123',
    },
    {
      id: 'STU001',
      name: 'Aarav Reddy',
      role: 'student',
      identifier: 'STU001',
      email: 'aarav@email.com',
      studentId: 'STU001',
      section: 'CSE-5A',
      semester: 5,
      password: 'student123',
    },
    {
      id: 'STU002',
      name: 'Maya Sharma',
      role: 'student',
      identifier: 'STU002',
      email: 'maya@email.com',
      studentId: 'STU002',
      section: 'ECE-5B',
      semester: 5,
      password: 'student123',
    },
  ],
  profiles: [
    { studentId: 'STU001', name: 'Aarav Reddy', branch: 'CSE', section: 'A', semester: 5, gpaHistory: [8.1, 7.8, 7.2] },
    { studentId: 'STU002', name: 'Maya Sharma', branch: 'ECE', section: 'B', semester: 5, gpaHistory: [7.2, 7.5, 8.0] },
  ],
  subjects: [
    { code: 'CS501', name: 'Data Structures', credits: 4 },
    { code: 'CS502', name: 'Operating Systems', credits: 4 },
    { code: 'CS503', name: 'Database Systems', credits: 4 },
    { code: 'MA501', name: 'Discrete Mathematics', credits: 3 },
  ],
  marks: [
    { studentId: 'STU001', subjectCode: 'CS501', subjectName: 'Data Structures', test1: 66, test2: 61, finalExam: 58, assignmentsIncompletePct: 40, semester: 5 },
    { studentId: 'STU001', subjectCode: 'CS502', subjectName: 'Operating Systems', test1: 74, test2: 77, finalExam: 73, assignmentsIncompletePct: 10, semester: 5 },
    { studentId: 'STU001', subjectCode: 'CS503', subjectName: 'Database Systems', test1: 82, test2: 80, finalExam: 84, assignmentsIncompletePct: 5, semester: 5 },
    { studentId: 'STU001', subjectCode: 'MA501', subjectName: 'Discrete Mathematics', test1: 52, test2: 48, finalExam: 46, assignmentsIncompletePct: 35, semester: 5 },
    { studentId: 'STU002', subjectCode: 'CS501', subjectName: 'Data Structures', test1: 88, test2: 85, finalExam: 90, assignmentsIncompletePct: 5, semester: 5 },
  ],
  attendance: [
    { studentId: 'STU001', subjectCode: 'CS501', subjectName: 'Data Structures', present: 29, total: 42, semester: 5 },
    { studentId: 'STU001', subjectCode: 'CS502', subjectName: 'Operating Systems', present: 33, total: 40, semester: 5 },
    { studentId: 'STU001', subjectCode: 'CS503', subjectName: 'Database Systems', present: 35, total: 40, semester: 5 },
    { studentId: 'STU001', subjectCode: 'MA501', subjectName: 'Discrete Mathematics', present: 24, total: 40, semester: 5 },
    { studentId: 'STU002', subjectCode: 'CS501', subjectName: 'Data Structures', present: 37, total: 40, semester: 5 },
  ],
};

const delay = async <T>(data: T, timeout = 450): Promise<T> =>
  new Promise((resolve) => setTimeout(() => resolve(data), timeout));

const cloneSeed = (): StorageShape => JSON.parse(JSON.stringify(seedData)) as StorageShape;

function ensureAdminUser(db: StorageShape): StorageShape {
  const hasAdmin = db.users.some((user) => user.role === 'admin' || user.id === 'ADM001');
  if (hasAdmin) return db;

  db.users.unshift({
    id: 'ADM001',
    name: 'Dr. Ananya Iyer',
    role: 'admin',
    identifier: 'admin@ssplas.edu',
    email: 'admin@ssplas.edu',
    password: 'admin123',
  });
  return db;
}

const getDb = (): StorageShape => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const fresh = cloneSeed();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      return fresh;
    }
    const parsed = JSON.parse(raw) as StorageShape;
    const migrated = ensureAdminUser(parsed);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated));
    return migrated;
  } catch {
    const fresh = cloneSeed();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    return fresh;
  }
};

const setDb = (data: StorageShape) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
};

const deriveBranch = (section: string) => {
  const match = section.match(/^([A-Za-z]+)/);
  return match ? match[1].toUpperCase() : 'GEN';
};

const setSession = (session: LoginResponse) => {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
};

const percent = (v: number) => Number(v.toFixed(1));

const studentAverageMarks = (marks: MarkRecord[]) => {
  if (!marks.length) return 0;
  const total = marks.reduce((sum, m) => sum + (m.test1 + m.test2 + m.finalExam) / 3, 0);
  return percent(total / marks.length);
};

const studentAttendancePct = (records: AttendanceRecord[]) => {
  const present = records.reduce((sum, r) => sum + r.present, 0);
  const total = records.reduce((sum, r) => sum + r.total, 0);
  if (!total) return 0;
  return percent((present / total) * 100);
};

const buildRisk = (studentId: string) => {
  const db = getDb();
  const profile = db.profiles.find((p) => p.studentId === studentId);
  const marks = db.marks.filter((m) => m.studentId === studentId);
  const attendance = db.attendance.filter((a) => a.studentId === studentId);

  const avg = studentAverageMarks(marks);
  const attendancePct = studentAttendancePct(attendance);
  const gpaHistory = profile?.gpaHistory ?? [0, 0];
  const currentGpa = gpaHistory[gpaHistory.length - 1] ?? 0;
  const previousGpa = gpaHistory[gpaHistory.length - 2] ?? currentGpa;
  const gpaDrop = Math.max(previousGpa - currentGpa, 0);
  const assignmentsIncompletePct = marks.length
    ? percent(marks.reduce((sum, m) => sum + m.assignmentsIncompletePct, 0) / marks.length)
    : 0;

  return calculateRisk({
    attendancePct,
    averageMarksPct: avg,
    gpaDrop,
    incompleteAssignmentsPct: assignmentsIncompletePct,
  });
};

export async function loginUser(payload: LoginRequest): Promise<LoginResponse> {
  const db = getDb();
  const normalizedInput = payload.identifier.trim().toLowerCase();
  const user = db.users.find(
    (u) =>
      u.role === payload.role &&
      (
        u.identifier.toLowerCase() === normalizedInput ||
        u.email.toLowerCase() === normalizedInput ||
        u.id.toLowerCase() === normalizedInput
      ),
  );

  if (!user || user.password !== payload.password) {
    throw new Error('Invalid credentials');
  }

  const token = `mock-token-${user.id}-${Date.now()}`;
  const session = {
    token,
    user: {
      id: user.id,
      name: user.name,
      role: user.role,
      identifier: user.identifier,
      email: user.email,
      studentId: user.studentId,
      section: user.section,
      semester: user.semester,
    },
  };

  setSession(session);
  return delay(session);
}

export async function getStudentProfile(studentId: string): Promise<StudentProfile> {
  const profile = getDb().profiles.find((p) => p.studentId === studentId);
  if (!profile) {
    throw new Error('Student profile not found');
  }
  return delay(profile);
}

export async function getMarks(studentId: string): Promise<MarkRecord[]> {
  return delay(getDb().marks.filter((m) => m.studentId === studentId));
}

export async function saveMarks(payload: MarkRecord): Promise<MarkRecord> {
  const db = getDb();
  const index = db.marks.findIndex(
    (m) => m.studentId === payload.studentId && m.subjectCode === payload.subjectCode && m.semester === payload.semester,
  );

  if (index >= 0) {
    db.marks[index] = payload;
  } else {
    db.marks.push(payload);
  }

  setDb(db);
  return delay(payload);
}

export async function getAttendance(studentId: string): Promise<AttendanceRecord[]> {
  return delay(getDb().attendance.filter((a) => a.studentId === studentId));
}

export async function saveAttendance(payload: AttendanceRecord): Promise<AttendanceRecord> {
  const db = getDb();
  const index = db.attendance.findIndex(
    (a) => a.studentId === payload.studentId && a.subjectCode === payload.subjectCode && a.semester === payload.semester,
  );

  if (index >= 0) {
    db.attendance[index] = payload;
  } else {
    db.attendance.push(payload);
  }

  setDb(db);
  return delay(payload);
}

export async function getDashboardStats(studentId = 'STU001'): Promise<DashboardStats> {
  const db = getDb();
  const marks = db.marks.filter((m) => m.studentId === studentId);
  const attendance = db.attendance.filter((a) => a.studentId === studentId);
  const profile = db.profiles.find((p) => p.studentId === studentId);
  const risk = buildRisk(studentId);

  const currentGpa = profile?.gpaHistory[profile.gpaHistory.length - 1] ?? 0;
  const previousGpa = profile?.gpaHistory[profile.gpaHistory.length - 2] ?? currentGpa;

  return delay({
    avgMarksPct: studentAverageMarks(marks),
    attendancePct: studentAttendancePct(attendance),
    currentGpa,
    previousGpa,
    totalStudents: db.profiles.length,
    risk,
  });
}

export async function getSemesterComparison(studentId = 'STU001'): Promise<SemesterComparison> {
  const stats = await getDashboardStats(studentId);
  const db = getDb();
  const marks = db.marks.filter((m) => m.studentId === studentId);
  const prevAvg = Math.max(stats.avgMarksPct - 8.5, 0);
  const marksImprovementPct = percent(prevAvg === 0 ? 100 : ((stats.avgMarksPct - prevAvg) / prevAvg) * 100);
  const attendanceChangePct = percent(stats.attendancePct - Math.max(stats.attendancePct - 5.2, 0));

  const subjectGrowth = marks.map((m) => {
    const current = (m.test1 + m.test2 + m.finalExam) / 3;
    const previous = Math.max(current - 6, 1);
    return {
      subject: m.subjectName,
      changePct: percent(((current - previous) / previous) * 100),
    };
  });

  const gpaDifference = percent(stats.currentGpa - stats.previousGpa);
  const insight = gpaDifference >= 0
    ? 'Academic momentum is improving this semester.'
    : 'Performance dipped. Add focused intervention for weak subjects.';

  return delay({
    marksImprovementPct,
    attendanceChangePct,
    gpaDifference,
    subjectGrowth,
    insight,
  });
}

export async function getRiskAnalysis(studentId = 'STU001') {
  return delay(buildRisk(studentId));
}

export async function registerStudent(payload: RegisterStudentPayload): Promise<void> {
  const db = getDb();
  const normalizedId = payload.id.trim().toUpperCase();
  const normalizedEmail = payload.email.trim().toLowerCase();

  const existsId = db.users.some((u) => u.id.toUpperCase() === normalizedId || u.identifier.toUpperCase() === normalizedId);
  if (existsId) {
    throw new Error('Student ID already exists');
  }

  const existsEmail = db.users.some((u) => u.email.toLowerCase() === normalizedEmail);
  if (existsEmail) {
    throw new Error('Email already exists');
  }

  db.users.push({
    id: normalizedId,
    name: payload.name.trim(),
    role: 'student',
    identifier: normalizedId,
    email: normalizedEmail,
    studentId: normalizedId,
    section: payload.section.trim(),
    semester: payload.semester,
    password: payload.password,
  });

  db.profiles.push({
    studentId: normalizedId,
    name: payload.name.trim(),
    branch: deriveBranch(payload.section),
    section: payload.section.trim(),
    semester: payload.semester,
    gpaHistory: [7.0, 7.2],
  });

  setDb(db);
  await delay(undefined);
}

export async function getCurrentUserProfile(userId: string) {
  const db = getDb();
  const user = db.users.find((u) => u.id === userId);
  if (!user) {
    throw new Error('User not found');
  }
  return delay({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    section: user.section,
    semester: user.semester,
  });
}

export async function updateCurrentUserProfile(userId: string, payload: UpdateProfilePayload): Promise<LoginResponse['user']> {
  const db = getDb();
  const userIndex = db.users.findIndex((u) => u.id === userId);
  if (userIndex < 0) {
    throw new Error('User not found');
  }

  const nextEmail = payload.email.trim().toLowerCase();
  const duplicateEmail = db.users.some((u, index) => index !== userIndex && u.email.toLowerCase() === nextEmail);
  if (duplicateEmail) {
    throw new Error('Email already in use');
  }

  db.users[userIndex] = {
    ...db.users[userIndex],
    name: payload.name.trim(),
    email: nextEmail,
  };

  if (db.users[userIndex].role === 'student' && db.users[userIndex].studentId) {
    const profileIndex = db.profiles.findIndex((p) => p.studentId === db.users[userIndex].studentId);
    if (profileIndex >= 0) {
      db.profiles[profileIndex] = {
        ...db.profiles[profileIndex],
        name: payload.name.trim(),
      };
    }
  }

  setDb(db);

  const session = getStoredSession();
  const updatedUser: LoginResponse['user'] = {
    id: db.users[userIndex].id,
    name: db.users[userIndex].name,
    role: db.users[userIndex].role,
    identifier: db.users[userIndex].identifier,
    email: db.users[userIndex].email,
    studentId: db.users[userIndex].studentId,
    section: db.users[userIndex].section,
    semester: db.users[userIndex].semester,
  };

  if (session) {
    setSession({ ...session, user: updatedUser });
  }

  return delay(updatedUser);
}

export async function changeCurrentUserPassword(userId: string, currentPassword: string, newPassword: string): Promise<void> {
  const db = getDb();
  const userIndex = db.users.findIndex((u) => u.id === userId);
  if (userIndex < 0) {
    throw new Error('User not found');
  }

  if (db.users[userIndex].password !== currentPassword) {
    throw new Error('Current password is incorrect');
  }

  db.users[userIndex] = {
    ...db.users[userIndex],
    password: newPassword,
  };
  setDb(db);
  await delay(undefined);
}

export async function resetPasswordByIdentifier(payload: ForgotPasswordPayload): Promise<void> {
  const db = getDb();
  const userIndex = db.users.findIndex(
    (u) => u.role === payload.role && u.identifier.toLowerCase() === payload.identifier.trim().toLowerCase(),
  );

  if (userIndex < 0) {
    throw new Error(
      payload.role === 'student'
        ? 'Student ID not found'
        : payload.role === 'faculty'
          ? 'Faculty email not found'
          : 'Admin email not found',
    );
  }

  db.users[userIndex] = {
    ...db.users[userIndex],
    password: payload.newPassword,
  };

  setDb(db);
  await delay(undefined);
}

export function getStoredSession(): LoginResponse | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as LoginResponse;
  } catch {
    localStorage.removeItem(SESSION_KEY);
    return null;
  }
}

export function clearStoredSession() {
  localStorage.removeItem(SESSION_KEY);
}
