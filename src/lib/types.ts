export type Role = "student" | "professor" | "admin";

export const CAREERS = [
  "Ingeniería Aeronáutica",
  "Ingeniería Industrial",
  "Ingeniería en Sistemas Automotrices",
] as const;

export type Career = typeof CAREERS[number];

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  boleta?: string;
  career?: Career;
  semester?: number;
  group?: string;
}

export interface Subject {
  id: string;
  name: string;
  code: string;
  professor: string;
  credits: number;
  progress: number;
  grade: number;
  color: string;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  topic: string;
  difficulty: "easy" | "medium" | "hard";
}

export type ExamType = "unit" | "partial" | "final" | "diagnostic" | "previo";

export interface Exam {
  id: string;
  title: string;
  subjectId: string;
  subjectName: string;
  type: ExamType;
  duration: number;
  questions: Question[];
  totalQuestions: number;
}

export interface ExamAttempt {
  id: string;
  examId: string;
  userId: string;
  score: number;
  total: number;
  percentage: number;
  duration: number;
  date: string;
  answers: number[];
  topics: Record<string, { correct: number; total: number }>;
}

export interface AcademicAlert {
  id: string;
  userId: string;
  examId: string;
  level: "low" | "medium" | "high";
  message: string;
  topics: string[];
  date: string;
  read: boolean;
}

export interface EmailRecord {
  id: string;
  to: string;
  subject: string;
  type: "student_result" | "professor_report" | "alert";
  sentAt: string;
}

export interface StudentStats {
  average: number;
  totalExams: number;
  timeAverage: number;
  strongTopics: string[];
  weakTopics: string[];
  evolution: { date: string; score: number }[];
  subjectGrades: { name: string; grade: number; color: string }[];
  alerts: AcademicAlert[];
  riksLevel: "low" | "medium" | "high";
}

export interface GroupStats {
  average: number;
  passRate: number;
  hardestQuestions: { question: string; failRate: number }[];
  gradeDistribution: { range: string; count: number }[];
  comparison: { group: string; average: number }[];
  criticalSubjects: { name: string; avgGrade: number; color: string }[];
  studentsAtRisk: number;
}
