import type { AttendanceRecord } from '../../types';

export function validateAttendanceInput(form: AttendanceRecord): string {
  if (form.present < 0 || form.total <= 0 || form.present > form.total) {
    return 'Attendance values are invalid';
  }
  if (!form.studentId.trim() || !form.subjectCode.trim() || !form.subjectName.trim()) {
    return 'Student and subject details are required';
  }
  return '';
}
