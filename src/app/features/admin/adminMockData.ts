export type RiskLevel = 'Low' | 'Medium' | 'High';

export interface AdminStudent {
  rollNo: string;
  name: string;
  section: 'Section A' | 'Section B' | 'Section C';
  semester: number;
  gpa: number;
  attendance: number;
  risk: RiskLevel;
  backlogs: number;
  subjects: { subject: string; score: number }[];
  attendanceHistory: { month: string; value: number }[];
  marksTrend: { exam: string; marks: number }[];
}

export interface AdminFaculty {
  id: string;
  name: string;
  subject: string;
  sectionsHandled: string[];
  avgClassGpa: number;
  avgAttendance: number;
  highRiskPct: number;
  marksSubmissionStatus: 'On Time' | 'Delayed';
  sectionPerformance: { section: string; gpa: number; attendance: number; risk: number }[];
  monthlyPerformance: { month: string; gpa: number; attendance: number }[];
}

export interface SectionSummary {
  section: 'Section A' | 'Section B' | 'Section C';
  avgGpa: number;
  attendance: number;
  highRiskCount: number;
  students: number;
}

export interface RiskCell {
  section: 'Section A' | 'Section B' | 'Section C';
  semester: string;
  riskPct: number;
  highRiskCount: number;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  role: 'Faculty' | 'Student';
  actionType: string;
  description: string;
}

export const students: AdminStudent[] = [
  {
    rollNo: 'CSE2301',
    name: 'Aarav Reddy',
    section: 'Section A',
    semester: 5,
    gpa: 8.4,
    attendance: 91,
    risk: 'Low',
    backlogs: 0,
    subjects: [
      { subject: 'DSA', score: 82 },
      { subject: 'DBMS', score: 78 },
      { subject: 'OS', score: 80 },
      { subject: 'CN', score: 75 },
      { subject: 'AI', score: 77 },
    ],
    attendanceHistory: [
      { month: 'Aug', value: 89 },
      { month: 'Sep', value: 90 },
      { month: 'Oct', value: 92 },
      { month: 'Nov', value: 91 },
      { month: 'Dec', value: 93 },
    ],
    marksTrend: [
      { exam: 'Test 1', marks: 74 },
      { exam: 'Test 2', marks: 79 },
      { exam: 'Mid', marks: 81 },
      { exam: 'Final', marks: 84 },
    ],
  },
  {
    rollNo: 'CSE2302',
    name: 'Maya Sharma',
    section: 'Section A',
    semester: 5,
    gpa: 7.1,
    attendance: 83,
    risk: 'Medium',
    backlogs: 1,
    subjects: [
      { subject: 'DSA', score: 69 },
      { subject: 'DBMS', score: 71 },
      { subject: 'OS', score: 66 },
      { subject: 'CN', score: 68 },
      { subject: 'AI', score: 72 },
    ],
    attendanceHistory: [
      { month: 'Aug', value: 84 },
      { month: 'Sep', value: 82 },
      { month: 'Oct', value: 81 },
      { month: 'Nov', value: 83 },
      { month: 'Dec', value: 85 },
    ],
    marksTrend: [
      { exam: 'Test 1', marks: 63 },
      { exam: 'Test 2', marks: 66 },
      { exam: 'Mid', marks: 69 },
      { exam: 'Final', marks: 72 },
    ],
  },
  {
    rollNo: 'ECE2318',
    name: 'Ishaan Patel',
    section: 'Section B',
    semester: 5,
    gpa: 6.4,
    attendance: 77,
    risk: 'High',
    backlogs: 2,
    subjects: [
      { subject: 'Signals', score: 58 },
      { subject: 'VLSI', score: 62 },
      { subject: 'DSP', score: 56 },
      { subject: 'CN', score: 61 },
      { subject: 'Math', score: 59 },
    ],
    attendanceHistory: [
      { month: 'Aug', value: 81 },
      { month: 'Sep', value: 79 },
      { month: 'Oct', value: 76 },
      { month: 'Nov', value: 75 },
      { month: 'Dec', value: 77 },
    ],
    marksTrend: [
      { exam: 'Test 1', marks: 55 },
      { exam: 'Test 2', marks: 57 },
      { exam: 'Mid', marks: 60 },
      { exam: 'Final', marks: 62 },
    ],
  },
  {
    rollNo: 'ME2350',
    name: 'Niharika Das',
    section: 'Section C',
    semester: 5,
    gpa: 8.1,
    attendance: 88,
    risk: 'Low',
    backlogs: 0,
    subjects: [
      { subject: 'Thermo', score: 79 },
      { subject: 'Design', score: 82 },
      { subject: 'Manufacturing', score: 78 },
      { subject: 'Math', score: 76 },
      { subject: 'CAD', score: 81 },
    ],
    attendanceHistory: [
      { month: 'Aug', value: 86 },
      { month: 'Sep', value: 87 },
      { month: 'Oct', value: 89 },
      { month: 'Nov', value: 88 },
      { month: 'Dec', value: 90 },
    ],
    marksTrend: [
      { exam: 'Test 1', marks: 73 },
      { exam: 'Test 2', marks: 76 },
      { exam: 'Mid', marks: 79 },
      { exam: 'Final', marks: 82 },
    ],
  },
  {
    rollNo: 'CSE2377',
    name: 'Rohan Gupta',
    section: 'Section B',
    semester: 5,
    gpa: 6.9,
    attendance: 79,
    risk: 'High',
    backlogs: 2,
    subjects: [
      { subject: 'DSA', score: 60 },
      { subject: 'DBMS', score: 64 },
      { subject: 'OS', score: 58 },
      { subject: 'CN', score: 62 },
      { subject: 'AI', score: 59 },
    ],
    attendanceHistory: [
      { month: 'Aug', value: 83 },
      { month: 'Sep', value: 80 },
      { month: 'Oct', value: 78 },
      { month: 'Nov', value: 77 },
      { month: 'Dec', value: 79 },
    ],
    marksTrend: [
      { exam: 'Test 1', marks: 57 },
      { exam: 'Test 2', marks: 59 },
      { exam: 'Mid', marks: 61 },
      { exam: 'Final', marks: 64 },
    ],
  },
  {
    rollNo: 'ECE2362',
    name: 'Saanvi Menon',
    section: 'Section C',
    semester: 5,
    gpa: 7.8,
    attendance: 86,
    risk: 'Medium',
    backlogs: 1,
    subjects: [
      { subject: 'Signals', score: 74 },
      { subject: 'VLSI', score: 78 },
      { subject: 'DSP', score: 72 },
      { subject: 'CN', score: 76 },
      { subject: 'Math', score: 73 },
    ],
    attendanceHistory: [
      { month: 'Aug', value: 84 },
      { month: 'Sep', value: 85 },
      { month: 'Oct', value: 86 },
      { month: 'Nov', value: 87 },
      { month: 'Dec', value: 86 },
    ],
    marksTrend: [
      { exam: 'Test 1', marks: 68 },
      { exam: 'Test 2', marks: 72 },
      { exam: 'Mid', marks: 75 },
      { exam: 'Final', marks: 78 },
    ],
  },
];

export const faculty: AdminFaculty[] = [
  {
    id: 'F01',
    name: 'Dr. Kavitha Rao',
    subject: 'Data Structures',
    sectionsHandled: ['Section A', 'Section B'],
    avgClassGpa: 7.8,
    avgAttendance: 87,
    highRiskPct: 14,
    marksSubmissionStatus: 'On Time',
    sectionPerformance: [
      { section: 'Section A', gpa: 8.1, attendance: 90, risk: 9 },
      { section: 'Section B', gpa: 7.4, attendance: 84, risk: 18 },
    ],
    monthlyPerformance: [
      { month: 'Aug', gpa: 7.5, attendance: 85 },
      { month: 'Sep', gpa: 7.6, attendance: 86 },
      { month: 'Oct', gpa: 7.8, attendance: 87 },
      { month: 'Nov', gpa: 7.9, attendance: 88 },
      { month: 'Dec', gpa: 8, attendance: 89 },
    ],
  },
  {
    id: 'F02',
    name: 'Prof. Arjun Nair',
    subject: 'Operating Systems',
    sectionsHandled: ['Section A', 'Section C'],
    avgClassGpa: 7.5,
    avgAttendance: 84,
    highRiskPct: 19,
    marksSubmissionStatus: 'Delayed',
    sectionPerformance: [
      { section: 'Section A', gpa: 7.7, attendance: 86, risk: 15 },
      { section: 'Section C', gpa: 7.3, attendance: 83, risk: 22 },
    ],
    monthlyPerformance: [
      { month: 'Aug', gpa: 7.2, attendance: 82 },
      { month: 'Sep', gpa: 7.3, attendance: 83 },
      { month: 'Oct', gpa: 7.4, attendance: 84 },
      { month: 'Nov', gpa: 7.6, attendance: 85 },
      { month: 'Dec', gpa: 7.7, attendance: 86 },
    ],
  },
  {
    id: 'F03',
    name: 'Dr. Sneha Iqbal',
    subject: 'Database Systems',
    sectionsHandled: ['Section B', 'Section C'],
    avgClassGpa: 8.1,
    avgAttendance: 89,
    highRiskPct: 11,
    marksSubmissionStatus: 'On Time',
    sectionPerformance: [
      { section: 'Section B', gpa: 7.8, attendance: 87, risk: 13 },
      { section: 'Section C', gpa: 8.4, attendance: 91, risk: 9 },
    ],
    monthlyPerformance: [
      { month: 'Aug', gpa: 7.8, attendance: 87 },
      { month: 'Sep', gpa: 8, attendance: 88 },
      { month: 'Oct', gpa: 8.1, attendance: 89 },
      { month: 'Nov', gpa: 8.2, attendance: 90 },
      { month: 'Dec', gpa: 8.3, attendance: 91 },
    ],
  },
  {
    id: 'F04',
    name: 'Prof. Meera Joshi',
    subject: 'Digital Signal Processing',
    sectionsHandled: ['Section B'],
    avgClassGpa: 6.9,
    avgAttendance: 79,
    highRiskPct: 29,
    marksSubmissionStatus: 'Delayed',
    sectionPerformance: [{ section: 'Section B', gpa: 6.9, attendance: 79, risk: 29 }],
    monthlyPerformance: [
      { month: 'Aug', gpa: 6.6, attendance: 76 },
      { month: 'Sep', gpa: 6.7, attendance: 77 },
      { month: 'Oct', gpa: 6.8, attendance: 78 },
      { month: 'Nov', gpa: 6.9, attendance: 79 },
      { month: 'Dec', gpa: 7, attendance: 80 },
    ],
  },
];

export const sections: SectionSummary[] = [
  { section: 'Section A', avgGpa: 7.9, attendance: 88, highRiskCount: 6, students: 120 },
  { section: 'Section B', avgGpa: 7.1, attendance: 81, highRiskCount: 18, students: 115 },
  { section: 'Section C', avgGpa: 7.6, attendance: 85, highRiskCount: 10, students: 112 },
];

export const riskData: RiskCell[] = [
  { section: 'Section A', semester: 'Sem 1', riskPct: 12, highRiskCount: 4 },
  { section: 'Section A', semester: 'Sem 2', riskPct: 14, highRiskCount: 5 },
  { section: 'Section A', semester: 'Sem 3', riskPct: 16, highRiskCount: 6 },
  { section: 'Section A', semester: 'Sem 4', riskPct: 11, highRiskCount: 4 },
  { section: 'Section A', semester: 'Sem 5', riskPct: 10, highRiskCount: 3 },
  { section: 'Section B', semester: 'Sem 1', riskPct: 24, highRiskCount: 9 },
  { section: 'Section B', semester: 'Sem 2', riskPct: 27, highRiskCount: 11 },
  { section: 'Section B', semester: 'Sem 3', riskPct: 30, highRiskCount: 13 },
  { section: 'Section B', semester: 'Sem 4', riskPct: 26, highRiskCount: 10 },
  { section: 'Section B', semester: 'Sem 5', riskPct: 22, highRiskCount: 9 },
  { section: 'Section C', semester: 'Sem 1', riskPct: 18, highRiskCount: 6 },
  { section: 'Section C', semester: 'Sem 2', riskPct: 20, highRiskCount: 7 },
  { section: 'Section C', semester: 'Sem 3', riskPct: 21, highRiskCount: 8 },
  { section: 'Section C', semester: 'Sem 4', riskPct: 19, highRiskCount: 7 },
  { section: 'Section C', semester: 'Sem 5', riskPct: 17, highRiskCount: 6 },
];

export const auditLogs: AuditLog[] = [
  {
    id: 'L01',
    timestamp: '2026-02-12T09:45:00',
    role: 'Faculty',
    actionType: 'Marks Upload',
    description: 'Faculty uploaded Test 2 marks for Section A.',
  },
  {
    id: 'L02',
    timestamp: '2026-02-14T11:10:00',
    role: 'Faculty',
    actionType: 'Attendance Edit',
    description: 'Attendance modified for Section A.',
  },
  {
    id: 'L03',
    timestamp: '2026-02-15T15:30:00',
    role: 'Student',
    actionType: 'Appeal Raised',
    description: 'Student requested re-evaluation for DBMS internal marks.',
  },
  {
    id: 'L04',
    timestamp: '2026-02-16T10:50:00',
    role: 'Faculty',
    actionType: 'Risk Flag',
    description: 'High-risk alert updated for Section B.',
  },
  {
    id: 'L05',
    timestamp: '2026-02-17T13:05:00',
    role: 'Student',
    actionType: 'Profile Update',
    description: 'Student updated contact information.',
  },
  {
    id: 'L06',
    timestamp: '2026-02-18T17:20:00',
    role: 'Faculty',
    actionType: 'Marks Upload',
    description: 'Faculty uploaded lab marks for Section C.',
  },
];

export const semesterGpaTrend = [
  { semester: 'Sem 1', gpa: 7.2 },
  { semester: 'Sem 2', gpa: 7.3 },
  { semester: 'Sem 3', gpa: 7.4 },
  { semester: 'Sem 4', gpa: 7.5 },
  { semester: 'Sem 5', gpa: 7.6 },
  { semester: 'Sem 6', gpa: 7.8 },
];

export const sectionPerformanceChart = sections.map((item) => ({
  section: item.section.replace('Section ', ''),
  gpa: item.avgGpa,
  attendance: item.attendance,
  highRisk: item.highRiskCount,
}));

export const riskDistribution = [
  { name: 'Low', value: students.filter((student) => student.risk === 'Low').length },
  { name: 'Medium', value: students.filter((student) => student.risk === 'Medium').length },
  { name: 'High', value: students.filter((student) => student.risk === 'High').length },
];

export const institutionSummary = {
  totalStudents: 347,
  totalFaculty: 28,
  overallGpaPct: 76,
  overallAttendancePct: 84,
  highRiskStudents: 34,
  totalBacklogs: students.reduce((total, student) => total + student.backlogs, 0),
};
