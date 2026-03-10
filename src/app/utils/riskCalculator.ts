import type { RiskResult } from '../types';

export interface RiskInput {
  attendancePct: number;
  averageMarksPct: number;
  gpaDrop: number;
  incompleteAssignmentsPct: number;
}

export function calculateRisk(input: RiskInput): RiskResult {
  let score = 0;
  const reasons: string[] = [];

  if (input.attendancePct < 75) {
    score += 30;
    reasons.push('Attendance is below 75%.');
  }

  if (input.averageMarksPct < 50) {
    score += 40;
    reasons.push('Average marks are below 50%.');
  }

  if (input.gpaDrop > 1) {
    score += 20;
    reasons.push('GPA dropped by more than 1 point.');
  }

  if (input.incompleteAssignmentsPct > 30) {
    score += 10;
    reasons.push('Incomplete assignments are above 30%.');
  }

  const level: RiskResult['level'] = score >= 60 ? 'High' : score >= 30 ? 'Medium' : 'Low';

  return {
    score,
    level,
    reasons,
  };
}
