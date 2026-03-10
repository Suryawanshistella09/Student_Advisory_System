import type { AdvisoryResult, MarkRecord } from '../types';

interface AdvisoryInput {
  marks: MarkRecord[];
  attendancePct: number;
  riskScore: number;
}

const averageOfMark = (mark: MarkRecord) => (mark.test1 + mark.test2 + mark.finalExam) / 3;

export function generateAdvisory(input: AdvisoryInput): AdvisoryResult {
  const prioritizedSubjects = [...input.marks]
    .map((m) => ({ subject: m.subjectName, score: Number(averageOfMark(m).toFixed(1)) }))
    .sort((a, b) => a.score - b.score);

  const baseHours = 10;
  const weakest = prioritizedSubjects[0]?.subject;

  const recommendedWeeklyHours = prioritizedSubjects.map((item) => {
    const factor = item.subject === weakest ? 1.4 : 1;
    return {
      subject: item.subject,
      hours: Number((baseHours / Math.max(prioritizedSubjects.length, 1) * factor).toFixed(1)),
    };
  });

  const recommendations: string[] = [];
  const interventionAlerts: string[] = [];

  if (input.attendancePct < 75) {
    recommendations.push('Add two guided revision sessions weekly to recover attendance impact.');
  }

  prioritizedSubjects.forEach((item) => {
    if (item.score > 85) {
      recommendations.push(`Take advanced practice sets for ${item.subject}.`);
    }
    if (item.score < 60) {
      recommendations.push(`Prioritize foundational concepts in ${item.subject}.`);
    }
  });

  if (input.riskScore >= 60) {
    interventionAlerts.push('High academic risk detected. Schedule faculty mentor intervention this week.');
  }

  if (!recommendations.length) {
    recommendations.push('Maintain current preparation strategy and review weekly performance trends.');
  }

  return {
    prioritizedSubjects,
    recommendedWeeklyHours,
    recommendations,
    interventionAlerts,
  };
}
