import type { MarkRecord } from '../../types';

export const calculateAverage = (mark: Pick<MarkRecord, 'test1' | 'test2' | 'finalExam'>) =>
  Number(((mark.test1 + mark.test2 + mark.finalExam) / 3).toFixed(1));

export function validateMarksInput(form: MarkRecord): string {
  const scoreFields = [form.test1, form.test2, form.finalExam];
  if (scoreFields.some((v) => v < 0 || v > 100)) {
    return 'Scores must be between 0 and 100';
  }
  if (form.assignmentsIncompletePct < 0 || form.assignmentsIncompletePct > 100) {
    return 'Incomplete assignments percentage must be between 0 and 100';
  }
  if (!form.studentId.trim() || !form.subjectCode.trim() || !form.subjectName.trim()) {
    return 'Student and subject details are required';
  }
  return '';
}
