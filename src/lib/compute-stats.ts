// =============================================================
// SAVE — Cálculo de estadísticas académicas desde datos reales
// =============================================================

import { ExamAttempt, Subject, AcademicAlert, StudentStats, GroupStats } from "./types";

export function computeStudentStats(
  attempts: ExamAttempt[],
  subjects: Subject[],
  alerts: AcademicAlert[]
): StudentStats {
  const total = attempts.reduce((acc, a) => acc + a.percentage, 0);
  const count = attempts.length;
  const weakTopics: string[] = [];
  const strongTopics: string[] = [];

  attempts.forEach(a => {
    Object.entries(a.topics || {}).forEach(([topic, data]) => {
      if (data.correct / data.total < 0.6 && !weakTopics.includes(topic)) weakTopics.push(topic);
      else if (data.correct / data.total >= 0.8 && !strongTopics.includes(topic)) strongTopics.push(topic);
    });
  });

  const avg = count > 0 ? Math.round(total / count) : 0;
  let riskLevel: "low" | "medium" | "high" = "low";
  if (avg < 60 || weakTopics.length >= 3) riskLevel = "high";
  else if (avg < 75 || weakTopics.length >= 2) riskLevel = "medium";

  return {
    average: avg,
    totalExams: count,
    timeAverage: count > 0 ? Math.round(attempts.reduce((a, e) => a + e.duration, 0) / count) : 0,
    strongTopics: [...new Set(strongTopics)],
    weakTopics: [...new Set(weakTopics)],
    evolution: attempts.map(a => ({ date: a.date, score: a.percentage })),
    subjectGrades: subjects.map(s => ({ name: s.name, grade: s.grade, color: s.color })),
    alerts,
    riksLevel: riskLevel,
  };
}

export function computeGroupStats(
  attempts: ExamAttempt[],
  subjects: Subject[]
): GroupStats {
  const avg = attempts.length > 0
    ? Math.round(attempts.reduce((a, e) => a + e.percentage, 0) / attempts.length)
    : 0;

  const passed = attempts.filter(a => a.percentage >= 60).length;
  const passRate = attempts.length > 0 ? Math.round((passed / attempts.length) * 100) : 0;

  const topicFailMap: Record<string, { fail: number; total: number }> = {};
  attempts.forEach(a => {
    Object.entries(a.topics || {}).forEach(([topic, data]) => {
      if (!topicFailMap[topic]) topicFailMap[topic] = { fail: 0, total: 0 };
      topicFailMap[topic].total += data.total;
      topicFailMap[topic].fail += data.total - data.correct;
    });
  });

  const hardestQuestions = Object.entries(topicFailMap)
    .sort(([, a], [, b]) => (b.fail / b.total) - (a.fail / a.total))
    .slice(0, 5)
    .map(([question, data]) => ({
      question,
      failRate: Math.round((data.fail / data.total) * 100),
    }));

  const gradeDistribution = [
    { range: "0-59", count: attempts.filter(a => a.percentage < 60).length },
    { range: "60-69", count: attempts.filter(a => a.percentage >= 60 && a.percentage < 70).length },
    { range: "70-79", count: attempts.filter(a => a.percentage >= 70 && a.percentage < 80).length },
    { range: "80-89", count: attempts.filter(a => a.percentage >= 80 && a.percentage < 90).length },
    { range: "90-100", count: attempts.filter(a => a.percentage >= 90).length },
  ];

  const criticalSubjects = subjects
    .filter(s => s.grade < 75)
    .map(s => ({ name: s.name, avgGrade: s.grade, color: s.color }));

  return {
    average: avg,
    passRate,
    hardestQuestions,
    gradeDistribution,
    comparison: [],
    criticalSubjects,
    studentsAtRisk: attempts.filter(a => a.percentage < 60).length,
  };
}
