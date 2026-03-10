export interface StudentAcademicSnapshot {
  rollNo: string;
  name: string;
  attendancePct: number;
  gpa: number;
  backlogs: number;
  riskLevel: 'Low' | 'Medium' | 'High';
  trend: 'Improving' | 'Stable' | 'Declining';
  subjects: Array<{ name: string; marks: number }>;
}

export interface FacultyAssistantResponse {
  text: string;
  alerts: string[];
  student?: StudentAcademicSnapshot;
}

const dataset: StudentAcademicSnapshot[] = [
  {
    rollNo: 'STU001',
    name: 'Aarav Reddy',
    attendancePct: 91,
    gpa: 8.4,
    backlogs: 0,
    riskLevel: 'Low',
    trend: 'Improving',
    subjects: [
      { name: 'Operating Systems', marks: 86 },
      { name: 'Computer Networks', marks: 83 },
      { name: 'AI Fundamentals', marks: 89 },
      { name: 'DBMS Advanced', marks: 81 },
    ],
  },
  {
    rollNo: 'STU012',
    name: 'Maya Sharma',
    attendancePct: 72,
    gpa: 6.9,
    backlogs: 2,
    riskLevel: 'High',
    trend: 'Declining',
    subjects: [
      { name: 'Operating Systems', marks: 54 },
      { name: 'Computer Networks', marks: 48 },
      { name: 'AI Fundamentals', marks: 62 },
      { name: 'DBMS Advanced', marks: 51 },
    ],
  },
  {
    rollNo: 'STU033',
    name: 'Ishaan Patel',
    attendancePct: 79,
    gpa: 7.3,
    backlogs: 1,
    riskLevel: 'Medium',
    trend: 'Stable',
    subjects: [
      { name: 'Operating Systems', marks: 68 },
      { name: 'Computer Networks', marks: 71 },
      { name: 'AI Fundamentals', marks: 75 },
      { name: 'DBMS Advanced', marks: 70 },
    ],
  },
];

function extractRollNumber(input: string): string | null {
  const match = input.toUpperCase().match(/\bSTU\d{3}\b/);
  return match ? match[0] : null;
}

function buildStudentSummary(student: StudentAcademicSnapshot): string {
  const subjectLine = student.subjects
    .map((subject) => `${subject.name}: ${subject.marks}`)
    .join(' | ');

  return [
    `Student: ${student.name} (${student.rollNo})`,
    `Attendance: ${student.attendancePct}%`,
    `GPA: ${student.gpa}`,
    `Backlogs: ${student.backlogs}`,
    `Risk Level: ${student.riskLevel}`,
    `Improvement Trend: ${student.trend}`,
    `Subject Marks: ${subjectLine}`,
  ].join('\n');
}

function buildAlerts(student: StudentAcademicSnapshot): string[] {
  const alerts: string[] = [];

  if (student.attendancePct < 75) {
    alerts.push('Attendance Warning: Student attendance is below 75%.');
  }

  if (student.backlogs > 0) {
    alerts.push(`Backlog Alert: ${student.backlogs} active backlog(s) require monitoring.`);
  }

  if (student.riskLevel === 'High') {
    alerts.push('Intervention Recommended: High risk profile detected. Schedule mentoring immediately.');
  }

  return alerts;
}

export async function resolveFacultyQuery(input: string): Promise<FacultyAssistantResponse> {
  const rollNo = extractRollNumber(input);

  if (!rollNo) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          text: 'Please include a roll number like STU001 to fetch full academic summary.',
          alerts: [],
        });
      }, 650);
    });
  }

  const student = dataset.find((item) => item.rollNo === rollNo);

  return new Promise((resolve) => {
    setTimeout(() => {
      if (!student) {
        resolve({
          text: `No academic record found for ${rollNo}. Try STU001, STU012, or STU033.`,
          alerts: [],
        });
        return;
      }

      resolve({
        text: buildStudentSummary(student),
        alerts: buildAlerts(student),
        student,
      });
    }, 850);
  });
}
